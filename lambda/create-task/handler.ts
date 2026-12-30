import { pool } from "../shared/db.js";

interface CreateTaskInput {
  title: string;
}

interface Task {
  id: string;
  title: string;
  status: string;
}

export const handler = async (event: CreateTaskInput): Promise<Task> => {
  if (!event.title || !event.title.trim()) {
    throw new Error("Task title is required");
  }

  const result = await pool.query<Task>(
    `INSERT INTO tasks (title, status)
     VALUES ($1, $2)
     RETURNING id, title, status`,
    [event.title.trim(), "PENDING"],
  );

  return result.rows[0];
};
