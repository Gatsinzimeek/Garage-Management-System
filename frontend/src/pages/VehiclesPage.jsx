import { useEffect, useState } from "react";
import api from "../services/api.js";

const VehiclesPage = () => {
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [form, setForm] = useState({
    plateNumber: "",
    make: "",
    model: "",
    year: "",
    vin: "",
  });

  useEffect(() => {
    const loadCustomers = async () => {
      const { data } = await api.get("/customers");
      setCustomers(data);
    };
    loadCustomers();
  }, []);

  const loadVehicles = async (customerId) => {
    if (!customerId) return;
    const { data } = await api.get(`/vehicles/customer/${customerId}`);
    setVehicles(data);
  };

  const handleCustomerChange = (e) => {
    const id = e.target.value;
    setSelectedCustomer(id);
    loadVehicles(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCustomer) return;
    await api.post("/vehicles", { ...form, customerId: selectedCustomer });
    setForm({ plateNumber: "", make: "", model: "", year: "", vin: "" });
    loadVehicles(selectedCustomer);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow p-4 space-y-3">
        <h2 className="text-lg font-semibold text-slate-800">Vehicles</h2>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Select Customer
          </label>
          <select
            value={selectedCustomer}
            onChange={handleCustomerChange}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="">Choose...</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        {selectedCustomer && (
          <form className="grid md:grid-cols-5 gap-3" onSubmit={handleSubmit}>
            {["plateNumber", "make", "model", "year", "vin"].map((field) => (
              <input
                key={field}
                placeholder={field}
                value={form[field]}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
                className="border rounded-lg px-3 py-2 text-sm"
              />
            ))}
            <button className="md:col-span-5 bg-amber-500 text-white rounded-lg py-2 text-sm font-medium">
              Add Vehicle
            </button>
          </form>
        )}
      </div>
      <div className="bg-white rounded-xl shadow p-4">
        <h3 className="font-semibold text-slate-800 mb-2">Customer Vehicles</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b">
              <th className="py-2">Plate</th>
              <th className="py-2">Make</th>
              <th className="py-2">Model</th>
              <th className="py-2">Year</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id} className="border-b last:border-0">
                <td className="py-2">{v.plate_number}</td>
                <td className="py-2">{v.make}</td>
                <td className="py-2">{v.model}</td>
                <td className="py-2">{v.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VehiclesPage;


