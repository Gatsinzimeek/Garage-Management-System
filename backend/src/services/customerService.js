import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../repositories/customerRepository.js";

export const listCustomers = () => getAllCustomers();

export const getCustomer = (id) => getCustomerById(id);

export const createCustomerService = (data) => {
  if (!data.name || !data.phone) {
    throw { status: 400, message: "Name and phone are required" };
  }
  return createCustomer(data);
};

export const updateCustomerService = (id, data) =>
  updateCustomer(id, data);

export const deleteCustomerService = (id) => deleteCustomer(id);


