import { pool } from "../shared/db";

export const handler = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT tasks_status_check CHECK (status IN ('PENDING', 'COMPLETED'))
    );
  `);
  return {
    statusCode: 200,
    body: "Migration 001_create_tasks applied successfully",
  };
};
