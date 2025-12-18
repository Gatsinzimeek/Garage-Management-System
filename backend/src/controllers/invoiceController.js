import {
  getInvoiceService,
  createInvoiceService,
  addPaymentService,
} from "../services/invoiceService.js";

export const getInvoiceController = async (req, res, next) => {
  try {
    const invoice = await getInvoiceService(req.params.id);
    if (!invoice) return res.status(404).json({ message: "Not found" });
    res.json(invoice);
  } catch (err) {
    next(err);
  }
};

export const createInvoiceController = async (req, res, next) => {
  try {
    const invoice = await createInvoiceService(req.body);
    res.status(201).json(invoice);
  } catch (err) {
    next(err);
  }
};

export const addPaymentController = async (req, res, next) => {
  try {
    const invoice = await addPaymentService({
      ...req.body,
      invoiceId: req.params.id,
    });
    res.json(invoice);
  } catch (err) {
    next(err);
  }
};


