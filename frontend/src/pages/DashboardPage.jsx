import api from "../services/api.js";
import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";

const DashboardPage = () => {
  const [summary, setSummary] = useState({
    jobs: 0,
    customers: 0,
    invoices: 0,
  });
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [jobs, customers] = await Promise.all([
          api.get("/jobs"),
          api.get("/customers"),
        ]);
        setSummary({
          jobs: jobs.data.length,
          customers: customers.data.length,
          invoices: 0,
        });
      } catch {
        // ignore
      }
    };
    load();
  }, []);

  const handleExportPdf = async () => {
    const [yearStr, monthStr] = month.split("-");
    const { data } = await api.get("/reports/jobs/monthly", {
      params: { year: yearStr, month: monthStr },
    });

    const doc = new jsPDF();
    doc.text(
      `Monthly Jobs Report - ${data.year}-${String(data.month).padStart(2, "0")}`,
      14,
      16
    );

    const rows = data.jobs.map((j) => [
      j.id,
      j.customer_name,
      j.plate_number,
      j.status,
      j.created_at,
    ]);

    doc.autoTable({
      head: [["ID", "Customer", "Vehicle", "Status", "Created At"]],
      body: rows,
      startY: 22,
    });

    doc.save(`jobs-report-${data.year}-${data.month}.pdf`);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-slate-800">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-slate-500">Customers</p>
          <p className="text-2xl font-semibold text-slate-800">
            {summary.customers}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <p className="text-sm text-slate-500">Open Jobs</p>
          <p className="text-2xl font-semibold text-slate-800">
            {summary.jobs}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 space-y-2">
          <p className="text-sm text-slate-500">Invoices</p>
          <p className="text-2xl font-semibold text-slate-800">
            {summary.invoices}
          </p>
          <div className="pt-2 border-t mt-2">
            <label className="block text-xs text-slate-500 mb-1">
              Monthly jobs report
            </label>
            <div className="flex gap-2 items-center">
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="border rounded px-2 py-1 text-xs"
              />
              <button
                type="button"
                onClick={handleExportPdf}
                className="bg-amber-500 text-white text-xs px-3 py-1 rounded"
              >
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;


