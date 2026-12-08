"use client";

import { useApi, type Vehicle } from "@/lib/api";
import { Loading, ErrorMessage } from "@/components/Messages";

export default function FleetPage() {
  const { data: vehicles, loading, error } = useApi<Vehicle[]>("/api/vehicles");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Fleet</h1>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}

      {vehicles && (
        <section className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Vehicle Number</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Driver</th>
                <th className="px-4 py-3">Availability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicles.map((v) => (
                <tr key={v.vehicleNumber} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{v.vehicleNumber}</td>
                  <td className="px-4 py-3">{v.vehicleType}</td>
                  <td className="px-4 py-3">{v.driverName}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        v.available ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {v.available ? "Available" : "On Delivery"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
