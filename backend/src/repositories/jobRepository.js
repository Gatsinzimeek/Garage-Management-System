import { query } from "../config/db.js";

export const getJobs = () => {
  return query(
    `SELECT j.*, v.plate_number, c.name as customer_name
     FROM jobs j
     JOIN vehicles v ON j.vehicle_id = v.id
     JOIN customers c ON v.customer_id = c.id
     ORDER BY j.created_at DESC`
  );
};

export const getJobById = async (id) => {
  const rows = await query("SELECT * FROM jobs WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createJob = async ({
  vehicleId,
  description,
  status = "PENDING",
}) => {
  const result = await query(
    "INSERT INTO jobs (vehicle_id, description, status, created_at) VALUES (?, ?, ?, NOW())",
    [vehicleId, description, status]
  );
  return getJobById(result.insertId);
};

export const updateJobStatus = async (id, status) => {
  await query("UPDATE jobs SET status = ? WHERE id = ?", [status, id]);
  return getJobById(id);
};

export const getMonthlyJobSummary = async (year, month) => {
  const jobs = await query(
    `SELECT j.*, v.plate_number, c.name as customer_name
     FROM jobs j
     JOIN vehicles v ON j.vehicle_id = v.id
     JOIN customers c ON v.customer_id = c.id
     WHERE YEAR(j.created_at) = ? AND MONTH(j.created_at) = ?
     ORDER BY j.created_at ASC`,
    [year, month]
  );

  const summary = await query(
    `SELECT status, COUNT(*) as count
     FROM jobs
     WHERE YEAR(created_at) = ? AND MONTH(created_at) = ?
     GROUP BY status`,
    [year, month]
  );

  return { jobs, summary };
};


