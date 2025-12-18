import { login, registerAdminIfNone, registerUser } from "../services/authService.js";

export const loginController = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await login(email, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

export const registerController = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const seedAdminController = async (req, res, next) => {
  try {
    const admin = await registerAdminIfNone();
    res.json({ message: "Admin ready", admin });
  } catch (err) {
    next(err);
  }
};


