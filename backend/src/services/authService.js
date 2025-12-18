import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByEmail, createUser } from "../repositories/userRepository.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwt";

export const registerAdminIfNone = async () => {
  const existing = await findByEmail("admin@garage.local");
  if (existing) return existing;
  const passwordHash = await bcrypt.hash("admin123", 10);
  return createUser({
    name: "Admin",
    email: "admin@garage.local",
    passwordHash,
    role: "ADMIN",
  });
};

export const registerUser = async ({ name, email, password, role }) => {
  if (!name || !email || !password) {
    throw { status: 400, message: "Name, email and password are required" };
  }

  const existing = await findByEmail(email);
  if (existing) {
    throw { status: 400, message: "Email already registered" };
  }

  // Only allow specific roles; default to SERVICE_MANAGER for normal users
  const allowedRoles = ["ADMIN", "SERVICE_MANAGER", "MECHANIC"];
  const finalRole = allowedRoles.includes(role) ? role : "SERVICE_MANAGER";

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({
    name,
    email,
    passwordHash,
    role: finalRole,
  });

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "8h" }
  );

  return { token, user };
};

export const login = async (email, password) => {
  const user = await findByEmail(email);
  if (!user) {
    throw { status: 400, message: "Invalid credentials" };
  }
  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    throw { status: 400, message: "Invalid credentials" };
  }
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "8h" }
  );
  return {
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  };
};


