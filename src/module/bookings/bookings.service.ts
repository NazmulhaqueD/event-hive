import { pool } from "../../db";
import AppError from "../../utils/appError";
import type { BookingPayload } from "./bookings.interface";

// * Create bookings into DB
const createBookingIntoDB = async (payload: BookingPayload, userId: string) => {
  const { event_id, tickets_booked } = payload;

  // * Validation request body
  if (!tickets_booked || tickets_booked <= 0) {
    throw new AppError(400, "Invalid ticket quantity");
  }

  // * Check find event
  const eventRes = await pool.query(
    `
    SELECT * FROM events WHERE id =$1
    `,
    [event_id],
  );
  const event = eventRes.rows[0];
  if (!event) {
    throw new AppError(404, "Event not found!");
  }

  // * Check ownership
  if (event.organizer_id === userId) {
    throw new AppError(403, "organizers cannot book their own events");
  }

  // * Check date is passed or not
  const currentDate = new Date();
  if (event.date < currentDate) {
    throw new AppError(400, "Event date has already passed!");
  }

  // * Check Sufficient seats
  if (event.available_seats < tickets_booked) {
    throw new AppError(400, "Insufficient seats!");
  }

  // * Calculate price Event update by available_seats
  const total_price = Number(event.price) * tickets_booked;
  const updateAvailableSeats = await pool.query(
    `
    UPDATE events
    SET available_seats = available_seats - $1, updated_at = Now()
    WHERE id=$2    
    `,
    [tickets_booked, event_id],
  );
  if (updateAvailableSeats.rowCount === 0) {
    throw new AppError(500, "Internal server error!");
  }
  
  // * Booking into db
  const bookingResult = await pool.query(
    `
    INSERT INTO bookings
    (event_id, attendee_id, tickets_booked, total_price) VALUES($1, $2, $3, $4) RETURNING *
    `,
    [event_id, userId, tickets_booked, total_price],
  );

  if (bookingResult.rowCount === 0) {
    throw new AppError(500, "Internal server error!");
  }
  return bookingResult;
};

export const bookingService = { createBookingIntoDB };
