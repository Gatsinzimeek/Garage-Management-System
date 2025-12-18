import {
  listCustomers,
  getCustomer,
  createCustomerService,
  updateCustomerService,
  deleteCustomerService,
} from "../services/customerService.js";

export const getCustomers = async (req, res, next) => {
  try {
    const customers = await listCustomers();
    res.json(customers);
  } catch (err) {
    next(err);
  }
};

export const getCustomerByIdController = async (req, res, next) => {
  try {
    const customer = await getCustomer(req.params.id);
    if (!customer) return res.status(404).json({ message: "Not found" });
    res.json(customer);
  } catch (err) {
    next(err);
  }
};

export const createCustomerController = async (req, res, next) => {
  try {
    const customer = await createCustomerService(req.body);
    res.status(201).json(customer);
  } catch (err) {
    next(err);
  }
};

export const updateCustomerController = async (req, res, next) => {
  try {
    const customer = await updateCustomerService(req.params.id, req.body);
    res.json(customer);
  } catch (err) {
    next(err);
  }
};

export const deleteCustomerController = async (req, res, next) => {
  try {
    await deleteCustomerService(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};


