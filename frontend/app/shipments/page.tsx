"use client";

import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { apiFetch, useApi, type Shipment, type Status } from "@/lib/api";
import { Loading, ErrorMessage } from "@/components/Messages";
import ShipmentTable from "@/components/ShipmentTable";

const emptyForm = {
  shipmentId: "",
  senderName: "",
  receiverName: "",
  origin: "",
  destination: "",
  status: "Pending" as Status,
};

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

export default function ShipmentsPage() {
  const { data: shipments, setData, loading, error } = useApi<Shipment[]>("/api/shipments");
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(field: string, value: string) {
    setForm({ ...form, [field]: value });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    setSaving(true);
    try {
      const created = await apiFetch<Shipment>("/api/shipments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      // Show the new shipment in the table straight away
      setData([...(shipments || []), created]);
      setForm(emptyForm);
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Shipments</h1>

      <section className="rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="mb-4 font-semibold text-slate-900">Add New Shipment</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="text-sm">
              Shipment ID
              <input className={inputClass} value={form.shipmentId} placeholder="RS-1009"
                onChange={(e) => handleChange("shipmentId", e.target.value)} required />
            </label>
            <label className="text-sm">
              Sender Name
              <input className={inputClass} value={form.senderName}
                onChange={(e) => handleChange("senderName", e.target.value)} required />
            </label>
            <label className="text-sm">
              Receiver Name
              <input className={inputClass} value={form.receiverName}
                onChange={(e) => handleChange("receiverName", e.target.value)} required />
            </label>
            <label className="text-sm">
              Origin
              <input className={inputClass} value={form.origin}
                onChange={(e) => handleChange("origin", e.target.value)} required />
            </label>
            <label className="text-sm">
              Destination
              <input className={inputClass} value={form.destination}
                onChange={(e) => handleChange("destination", e.target.value)} required />
            </label>
            <label className="text-sm">
              Status
              <select className={inputClass} value={form.status}
                onChange={(e) => handleChange("status", e.target.value)}>
                <option>Pending</option>
                <option>In Transit</option>
                <option>Delivered</option>
              </select>
            </label>
          </div>

          {formError && <ErrorMessage message={formError} />}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
          >
            <Plus size={16} />
            {saving ? "Adding..." : "Add Shipment"}
          </button>
        </form>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white">
        <h2 className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">All Shipments</h2>
        {loading && <Loading />}
        {error && <div className="p-4"><ErrorMessage message={error} /></div>}
        {shipments && <ShipmentTable shipments={shipments} />}
      </section>
    </div>
  );
}
