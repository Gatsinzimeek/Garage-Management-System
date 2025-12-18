-- Garage Management System - MySQL schema
-- Run this file in your MySQL server (e.g. via Workbench or CLI)

-- Create database (optional, if not already created)
CREATE DATABASE IF NOT EXISTS garage_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE garage_db;

-- Users table (for authentication)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'SERVICE_MANAGER', 'MECHANIC') NOT NULL DEFAULT 'ADMIN',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Customers
CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(150),
  address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Vehicles (many per customer)
CREATE TABLE IF NOT EXISTS vehicles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  plate_number VARCHAR(50) NOT NULL,
  make VARCHAR(100),
  model VARCHAR(100),
  year VARCHAR(10),
  vin VARCHAR(100),
  CONSTRAINT fk_vehicles_customer
    FOREIGN KEY (customer_id) REFERENCES customers(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Jobs / repair orders
CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_id INT NOT NULL,
  description TEXT NOT NULL,
  status ENUM('PENDING', 'IN_PROGRESS', 'COMPLETED', 'CLOSED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  start_time DATETIME NULL,
  end_time DATETIME NULL,
  CONSTRAINT fk_jobs_vehicle
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Invoices
CREATE TABLE IF NOT EXISTS invoices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  job_id INT NOT NULL,
  invoice_date DATETIME NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax DECIMAL(10,2) NOT NULL DEFAULT 0,
  discount DECIMAL(10,2) NOT NULL DEFAULT 0,
  total DECIMAL(10,2) NOT NULL DEFAULT 0,
  status ENUM('UNPAID', 'PARTIAL', 'PAID') NOT NULL DEFAULT 'UNPAID',
  CONSTRAINT fk_invoices_job
    FOREIGN KEY (job_id) REFERENCES jobs(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Payments against invoices
CREATE TABLE IF NOT EXISTS payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  invoice_id INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  method ENUM('CASH', 'CARD', 'MOBILE', 'OTHER') NOT NULL DEFAULT 'CASH',
  paid_at DATETIME NOT NULL,
  CONSTRAINT fk_payments_invoice
    FOREIGN KEY (invoice_id) REFERENCES invoices(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- Optional: simple mechanics table if you extend the app later
CREATE TABLE IF NOT EXISTS mechanics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  phone VARCHAR(50),
  specialization VARCHAR(150)
) ENGINE=InnoDB;

-- Optional: link mechanics to jobs
CREATE TABLE IF NOT EXISTS job_mechanics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  job_id INT NOT NULL,
  mechanic_id INT NOT NULL,
  role VARCHAR(100),
  CONSTRAINT fk_job_mechanics_job
    FOREIGN KEY (job_id) REFERENCES jobs(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_job_mechanics_mechanic
    FOREIGN KEY (mechanic_id) REFERENCES mechanics(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;


