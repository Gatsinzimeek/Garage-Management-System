import {
  listCustomerVehicles,
  getVehicle,
  createVehicleService,
  updateVehicleService,
  deleteVehicleService,
} from "../services/vehicleService.js";

export const getVehiclesForCustomer = async (req, res, next) => {
  try {
    const vehicles = await listCustomerVehicles(req.params.customerId);
    res.json(vehicles);
  } catch (err) {
    next(err);
  }
};

export const getVehicleByIdController = async (req, res, next) => {
  try {
    const vehicle = await getVehicle(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Not found" });
    res.json(vehicle);
  } catch (err) {
    next(err);
  }
};

export const createVehicleController = async (req, res, next) => {
  try {
    const vehicle = await createVehicleService(req.body);
    res.status(201).json(vehicle);
  } catch (err) {
    next(err);
  }
};

export const updateVehicleController = async (req, res, next) => {
  try {
    const vehicle = await updateVehicleService(req.params.id, req.body);
    res.json(vehicle);
  } catch (err) {
    next(err);
  }
};

export const deleteVehicleController = async (req, res, next) => {
  try {
    await deleteVehicleService(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};


