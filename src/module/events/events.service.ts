import { pool } from "../../db";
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

export const eventsService = {
  createEventsIntoDB,
  getEventsFromDB,
  getSingleEventFromDB,
};
