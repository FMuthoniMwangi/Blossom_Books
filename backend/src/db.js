import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

/* Create a connection pool using the DATABASE_URL from .env */
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

/* Test the connection when the server starts */
pool.connect((err, client, release) => {
  if (err) {
    console.error("Database connection error:", err.message);
    return;
  }
  release();
  console.log("Connected to PostgreSQL database");
});
