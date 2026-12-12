import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const config = {
  PORT: Number(process.env.PORT),
  database_url: process.env.DATABASE_URL as string,
};

export default config;
