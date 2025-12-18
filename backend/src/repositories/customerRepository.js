import { query } from "../config/db.js";

export const getAllCustomers = () => {
  return query("SELECT * FROM customers ORDER BY created_at DESC");
};

export const getCustomerById = async (id) => {
  const rows = await query("SELECT * FROM customers WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createCustomer = async ({ name, phone, email, address }) => {
  const result = await query(
    "INSERT INTO customers (name, phone, email, address, created_at) VALUES (?, ?, ?, ?, NOW())",
    [name, phone, email, address]
  );
  return getCustomerById(result.insertId);
};

export const updateCustomer = async (id, { name, phone, email, address }) => {
  await query(
    "UPDATE customers SET name = ?, phone = ?, email = ?, address = ? WHERE id = ?",
    [name, phone, email, address, id]
  );
  return getCustomerById(id);
};

export const deleteCustomer = async (id) => {
  await query("DELETE FROM customers WHERE id = ?", [id]);
};


