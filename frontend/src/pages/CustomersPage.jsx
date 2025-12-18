import { useEffect, useState } from "react";
import api from "../services/api.js";

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const load = async () => {
    const { data } = await api.get("/customers");
    setCustomers(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/customers", form);
    setForm({ name: "", phone: "", email: "", address: "" });
    load();
  };

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-1 bg-white rounded-xl shadow p-4 space-y-4">
        <h2 className="text-lg font-semibold text-slate-800">Add Customer</h2>
        <form className="space-y-3" onSubmit={handleSubmit}>
          {["name", "phone", "email", "address"].map((field) => (
            <div key={field}>
              <label className="block text-xs font-medium text-slate-600 mb-1 capitalize">
                {field}
              </label>
              <input
                type="text"
                value={form[field]}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          ))}
          <button className="w-full bg-amber-500 text-white rounded-lg py-2 text-sm font-medium">
            Save
          </button>
        </form>
      </div>
      <div className="md:col-span-2 bg-white rounded-xl shadow p-4">
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Customers</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b">
              <th className="py-2">Name</th>
              <th className="py-2">Phone</th>
              <th className="py-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b last:border-0">
                <td className="py-2">{c.name}</td>
                <td className="py-2">{c.phone}</td>
                <td className="py-2">{c.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomersPage;


