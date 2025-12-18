## Garage Management System (Web Based)

This is a web‑based **Garage Management System** to manage:
- Customers & vehicles
- Service requests & repair jobs
- Mechanics & job assignments
- Billing, payments, and reports

### Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js, JWT authentication
- **Database**: MySQL
- **Version Control**: Git + GitHub
- **Containerization**: Docker & Docker Compose

### Quick Start (Without Docker)

1. **Backend**
   - `cd backend`
   - `npm install`
   - Create `.env` from `.env.example` and adjust values.
   - `npm run dev`

2. **Frontend**
   - `cd frontend`
   - `npm install`
   - `npm run dev`

### Running Tests

1. **Backend tests (Jest)**
   - `cd backend`
   - Install dev dependencies if you have not already: `npm install`
   - Run all backend unit tests: `npm test`
   - Run in watch mode: `npm run test:watch`

2. **Frontend tests (Vitest + Testing Library)**
   - `cd frontend`
   - Install dev dependencies if you have not already: `npm install`
   - Run all frontend tests: `npm test`
   - Run in watch mode: `npm run test:watch`
   - Optional UI test runner: `npm run test:ui`

### With Docker

- From project root:
  - `docker-compose up --build`

Backend will be available on `http://localhost:5000`, frontend on `http://localhost:3000`.


