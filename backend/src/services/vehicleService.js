import {
  getVehiclesByCustomer,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from "../repositories/vehicleRepository.js";

export const listCustomerVehicles = (customerId) =>
  getVehiclesByCustomer(customerId);

export const getVehicle = (id) => getVehicleById(id);

export const createVehicleService = (data) => {
  if (!data.customerId || !data.plateNumber) {
    throw { status: 400, message: "Customer and plate number are required" };
  }
  return createVehicle(data);
};

export const updateVehicleService = (id, data) =>
  updateVehicle(id, data);

export const deleteVehicleService = (id) => deleteVehicle(id);


