import { query } from "../config/db.js";

export const getInvoiceById = async (id) => {
  const rows = await query("SELECT * FROM invoices WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createInvoice = async ({ jobId, subtotal, tax, discount, total }) => {
  const result = await query(
    "INSERT INTO invoices (job_id, invoice_date, subtotal, tax, discount, total, status) VALUES (?, NOW(), ?, ?, ?, ?, 'UNPAID')",
    [jobId, subtotal, tax, discount, total]
  );
  return getInvoiceById(result.insertId);
};

export const addPayment = async ({ invoiceId, amount, method }) => {
  await query(
    "INSERT INTO payments (invoice_id, amount, method, paid_at) VALUES (?, ?, ?, NOW())",
    [invoiceId, amount, method]
  );
  // Simple status update: mark as PAID if total paid >= total
  const [invoice] = await query(
    "SELECT total FROM invoices WHERE id = ?",
    [invoiceId]
  );
  const [sumRow] = await query(
    "SELECT SUM(amount) as paid FROM payments WHERE invoice_id = ?",
    [invoiceId]
  );
  if (sumRow.paid >= invoice.total) {
    await query("UPDATE invoices SET status = 'PAID' WHERE id = ?", [
      invoiceId,
    ]);
  } else {
    await query("UPDATE invoices SET status = 'PARTIAL' WHERE id = ?", [
      invoiceId,
    ]);
  }
  return getInvoiceById(invoiceId);
};


