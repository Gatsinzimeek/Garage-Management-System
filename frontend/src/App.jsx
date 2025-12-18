import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import CustomersPage from "./pages/CustomersPage.jsx";
import VehiclesPage from "./pages/VehiclesPage.jsx";
import JobsPage from "./pages/JobsPage.jsx";
import InvoicesPage from "./pages/InvoicesPage.jsx";

const isAuthenticated = () => !!localStorage.getItem("token");

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
};

const PrivateRoute = ({ children, roles }) => {
  const user = getCurrentUser();
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  if (roles && (!user || !roles.includes(user.role))) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

const App = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="font-semibold text-lg">Garage Management System</h1>
        {isAuthenticated() && (
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/dashboard" className="hover:text-amber-400">
              Dashboard
            </Link>
            {user?.role !== "MECHANIC" && (
              <>
                <Link to="/customers" className="hover:text-amber-400">
                  Customers
                </Link>
                <Link to="/vehicles" className="hover:text-amber-400">
                  Vehicles
                </Link>
                <Link to="/invoices" className="hover:text-amber-400">
                  Invoices
                </Link>
              </>
            )}
            <Link to="/jobs" className="hover:text-amber-400">
              Jobs
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="ml-4 px-3 py-1 rounded-full border border-amber-400 text-xs hover:bg-amber-400 hover:text-slate-900 transition"
            >
              Logout
            </button>
          </nav>
        )}
      </header>
      <main className="flex-1 p-6">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute roles={["ADMIN", "SERVICE_MANAGER", "MECHANIC"]}>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/customers"
            element={
              <PrivateRoute roles={["ADMIN", "SERVICE_MANAGER"]}>
                <CustomersPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/vehicles"
            element={
              <PrivateRoute roles={["ADMIN", "SERVICE_MANAGER"]}>
                <VehiclesPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/jobs"
            element={
              <PrivateRoute roles={["ADMIN", "SERVICE_MANAGER", "MECHANIC"]}>
                <JobsPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/invoices"
            element={
              <PrivateRoute roles={["ADMIN", "SERVICE_MANAGER"]}>
                <InvoicesPage />
              </PrivateRoute>
            }
          />
          <Route
            path="*"
            element={
              isAuthenticated() ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;


