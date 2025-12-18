import { useState } from "react";
import api from "../services/api.js";

const InvoicesPage = () => {
  const [jobId, setJobId] = useState("");
  const [subtotal, setSubtotal] = useState("");
  const [message, setMessage] = useState("");

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    setMessage("");
    const { data } = await api.post("/invoices", {
      jobId,
      subtotal: Number(subtotal),
    });
    setMessage(`Invoice ${data.id} created with total ${data.total}`);
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-4">
      <h2 className="text-lg font-semibold text-slate-800">Invoices</h2>
      <form className="flex flex-wrap gap-3" onSubmit={handleCreateInvoice}>
        <input
          placeholder="Job ID"
          value={jobId}
          onChange={(e) => setJobId(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder="Subtotal"
          value={subtotal}
          onChange={(e) => setSubtotal(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        />
        <button className="bg-amber-500 text-white rounded-lg px-4 py-2 text-sm font-medium">
          Create Invoice
        </button>
      </form>
      {message && (
        <p className="text-sm text-emerald-600 bg-emerald-50 border border-emerald-100 rounded px-3 py-2">
          {message}
        </p>
      )}
    </div>
  );
};

export default InvoicesPage;


