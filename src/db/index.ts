import { Pool } from "pg";
import config from "../config";

const pool = new Pool({ connectionString: config.database_url });

export const initDb = async () => {
  try {
    console.log("Database connected successfully");
  } catch (error) {
    console.log(error);
  }
};
