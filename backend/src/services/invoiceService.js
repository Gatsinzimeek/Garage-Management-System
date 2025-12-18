import {
  getInvoiceById,
  createInvoice,
  addPayment,
} from "../repositories/invoiceRepository.js";

export const getInvoiceService = (id) => getInvoiceById(id);

export const createInvoiceService = (data) => {
  if (!data.jobId || !data.subtotal) {
    throw { status: 400, message: "Job and subtotal are required" };
  }
  const tax = data.tax || 0;
  const discount = data.discount || 0;
  const total = data.total || data.subtotal + tax - discount;
  return createInvoice({ ...data, tax, discount, total });
};

export const addPaymentService = (data) => {
  if (!data.invoiceId || !data.amount || !data.method) {
    throw { status: 400, message: "Invoice, amount and method are required" };
  }
  return addPayment(data);
};


