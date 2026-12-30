import { pool } from "../shared/db.js";

interface Task {
  id: string;
  title: string;
  status: string;
}

export const handler = async (): Promise<Task[]> => {
  const result = await pool.query<Task>(
    `SELECT id, title, status
     FROM tasks
     ORDER BY id ASC`,
  );

  return result.rows;
};
