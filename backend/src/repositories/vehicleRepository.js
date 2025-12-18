import { query } from "../config/db.js";

export const getVehiclesByCustomer = (customerId) => {
  return query("SELECT * FROM vehicles WHERE customer_id = ?", [customerId]);
};

export const getVehicleById = async (id) => {
  const rows = await query("SELECT * FROM vehicles WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createVehicle = async ({
  customerId,
  plateNumber,
  make,
  model,
  year,
  vin,
}) => {
  const result = await query(
    "INSERT INTO vehicles (customer_id, plate_number, make, model, year, vin) VALUES (?, ?, ?, ?, ?, ?)",
    [customerId, plateNumber, make, model, year, vin]
  );
  return getVehicleById(result.insertId);
};

export const updateVehicle = async (
  id,
  { plateNumber, make, model, year, vin }
) => {
  await query(
    "UPDATE vehicles SET plate_number = ?, make = ?, model = ?, year = ?, vin = ? WHERE id = ?",
    [plateNumber, make, model, year, vin, id]
  );
  return getVehicleById(id);
};

export const deleteVehicle = async (id) => {
  await query("DELETE FROM vehicles WHERE id = ?", [id]);
};


