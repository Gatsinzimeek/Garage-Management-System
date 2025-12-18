import { useEffect, useState } from "react";
import api from "../services/api.js";

const JobsPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    vehicleId: "",
    description: "",
  });

  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  })();

  const load = async () => {
    const [jobsRes, customersRes] = await Promise.all([
      api.get("/jobs"),
      api.get("/customers"),
    ]);
    setJobs(jobsRes.data);
    // simple vehicle list: first customer's vehicles
    if (customersRes.data[0]) {
      const v = await api.get(`/vehicles/customer/${customersRes.data[0].id}`);
      setVehicles(v.data);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/jobs", form);
    setForm({ vehicleId: "", description: "" });
    load();
  };

  const handleStatusChange = async (jobId, status) => {
    await api.patch(`/jobs/${jobId}/status`, { status });
    load();
  };

  return (
    <div className="space-y-4">
      {currentUser?.role !== "MECHANIC" && (
        <div className="bg-white rounded-xl shadow p-4 space-y-3">
          <h2 className="text-lg font-semibold text-slate-800">Create Job</h2>
          <form className="grid md:grid-cols-3 gap-3" onSubmit={handleSubmit}>
            <select
              value={form.vehicleId}
              onChange={(e) =>
                setForm({ ...form, vehicleId: e.target.value })
              }
              className="border rounded-lg px-3 py-2 text-sm"
            >
              <option value="">Select vehicle</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.plate_number}
                </option>
              ))}
            </select>
            <input
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="border rounded-lg px-3 py-2 text-sm"
            />
            <button className="bg-amber-500 text-white rounded-lg py-2 text-sm font-medium">
              Create Job
            </button>
          </form>
        </div>
      )}
      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="font-semibold text-slate-800 mb-2">Job List</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b">
              <th className="py-2">ID</th>
              <th className="py-2">Vehicle</th>
              <th className="py-2">Status</th>
              <th className="py-2">Description</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id} className="border-b last:border-0">
                <td className="py-2">{j.id}</td>
                <td className="py-2">{j.plate_number}</td>
                <td className="py-2">
                  <select
                    value={j.status}
                    onChange={(e) => handleStatusChange(j.id, e.target.value)}
                    className="border rounded px-2 py-1 text-xs"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CLOSED">Closed</option>
                  </select>
                </td>
                <td className="py-2 text-xs text-slate-700">{j.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobsPage;


