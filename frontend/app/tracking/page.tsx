"use client";

import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useApi, type Shipment } from "@/lib/api";
import { Loading, ErrorMessage } from "@/components/Messages";
import StatusBadge from "@/components/StatusBadge";

const steps = ["Pending", "In Transit", "Delivered"];

export default function TrackingPage() {
  const { data: shipments, loading, error } = useApi<Shipment[]>("/api/shipments");
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Shipment | null>(null);
  const [notFound, setNotFound] = useState(false);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const id = query.trim().toLowerCase();
    const found = (shipments || []).find((s) => s.shipmentId.toLowerCase() === id);
    setResult(found || null);
    setNotFound(!found);
  }

  // Progress: Pending = 1 of 3 steps, In Transit = 2 of 3, Delivered = 3 of 3
  const currentStep = result ? steps.indexOf(result.status) : 0;
  const percent = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Tracking</h1>

      <form onSubmit={handleSearch} className="flex max-w-xl gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter shipment ID, e.g. RS-1002"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          disabled={loading || !!error}
          className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          <Search size={16} />
          Track
        </button>
      </form>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {notFound && <ErrorMessage message={`No shipment found with ID "${query.trim()}".`} />}

      {result && (
        <section className="max-w-2xl rounded-lg border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">{result.shipmentId}</h2>
            <StatusBadge status={result.status} />
          </div>

          <dl className="mb-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-slate-500">Origin</dt>
              <dd className="font-medium text-slate-900">{result.origin}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Destination</dt>
              <dd className="font-medium text-slate-900">{result.destination}</dd>
            </div>
          </dl>

          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-500">Delivery progress</span>
              <span className="font-medium text-slate-900">{percent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-200">
              <div className="h-2 rounded-full bg-blue-600" style={{ width: `${percent}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs">
              {steps.map((step, i) => (
                <span key={step} className={i <= currentStep ? "font-medium text-blue-700" : "text-slate-400"}>
                  {step}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
