import { pool } from "../../db";
import AppError from "../../utils/appError";
import type { IEventsPayload } from "./event.interface";

const createEventsIntoDB = async (
  payload: IEventsPayload,
  organizer_id: number,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const result = await pool.query(
    `
      INSERT INTO events (title,description,category,date,location,total_seats,available_seats,price,organizer_id)
      VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *
      `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      total_seats,
      price,
      organizer_id,
    ],
  );

  return result;
};

const getEventsFromDB = async (search: string) => {
  if (!search) {
    const result = await pool.query(`
      SELECT * FROM events
      `);

    return result.rows;
  }
  const result = await pool.query(
    `
  SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1
  ORDER BY created_at DESC
  `,
    [`%${search}%`],
  );

  if (result.rowCount === 0) {
    throw new Error("Event not found!");
  }

  return result.rows;
};

const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [id],
  );
  if (result.rowCount === 0) {
    throw new Error("Event is not found!");
  }
  const organizer = await pool.query(
    `
    SELECT id, name, email FROM users WHERE id=$1
    `,
    [result.rows[0].organizer_id],
  );
  return { ...result.rows[0], organizer: organizer.rows[0] };
};

const updateEventIntoDB = async (
  payload: any,
  eventId: string,
  userId: string,
) => {
  const eventRes = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [eventId],
  );
  if (eventRes.rowCount === 0) {
    throw new AppError(404, "This event is not found!");
  }
  // check ownership
  if (eventRes.rows[0].organizer_id !== userId) {
    throw new AppError(403, "Forbidden!");
  }

  // * Dynamic query operation
  let availableSeats = eventRes.rows[0].available_seats;
  const fields = Object.keys(payload);
  const values = Object.values(payload);

  const setQuery = fields
    .map((field, index) => `${field}=$${index + 1}`)
    .join(", ");

  let finalSetQuery = setQuery;
  if (payload.total_seats !== undefined) {
    values.push(availableSeats);

    finalSetQuery += `, available_seats=$${values.length}`;
  }

  values.push(eventId);

  // * Database update query
  const result = await pool.query(
    `
  UPDATE events SET ${finalSetQuery}, updated_at=NOW()
  WHERE id=$${values.length} RETURNING *
  `,
    values,
  );
  return result;
};

const deleteEventFromDB = async (eventId: string, userId: string) => {
  //* check event exists or not
  const eventRes = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [eventId],
  );

  const event = eventRes.rows[0];
  if (!event) {
    throw new AppError(400, "Event not found!");
  }
  // * Check ownership
  console.log(event, userId);
  if (event.organizer_id !== userId) {
    throw new AppError(403, "You are not the owner of this event!");
  }

  //* Check confirm booking ?
  const confirmBooking = await pool.query(
    `
    SELECT id FROM bookings WHERE event_id=$1 AND status='confirmed'
    `,
    [eventId],
  );
  if (confirmBooking.rowCount !== 0) {
    throw new AppError(400, "Cannot delete event with confirmed bookings");
  }

  // * Delete event from db
  const deleteEvent = await pool.query(
    `
    DELETE FROM events WHERE id=$1
    `,
    [eventId],
  );
  return null;
};
export const eventsService = {
  createEventsIntoDB,
  getEventsFromDB,
  getSingleEventFromDB,
  updateEventIntoDB,
  deleteEventFromDB,
};
