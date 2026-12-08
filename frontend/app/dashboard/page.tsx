"use client";

import { Package, Truck, CheckCircle, Activity } from "lucide-react";
import { useApi, type DashboardStats } from "@/lib/api";
import { Loading, ErrorMessage } from "@/components/Messages";
import ShipmentTable from "@/components/ShipmentTable";

export default function DashboardPage() {
  const { data, loading, error } = useApi<DashboardStats>("/api/dashboard");

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const cards = [
    { label: "Total Shipments", value: data.totalShipments, icon: Package, color: "bg-blue-100 text-blue-700" },
    { label: "Active Deliveries", value: data.activeDeliveries, icon: Activity, color: "bg-amber-100 text-amber-700" },
    { label: "Available Vehicles", value: data.availableVehicles, icon: Truck, color: "bg-purple-100 text-purple-700" },
    { label: "Delivered Shipments", value: data.deliveredShipments, icon: CheckCircle, color: "bg-green-100 text-green-700" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-5">
            <div className={`rounded-md p-3 ${color}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="text-2xl font-semibold text-slate-900">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="rounded-lg border border-slate-200 bg-white">
        <h2 className="border-b border-slate-200 px-4 py-3 font-semibold text-slate-900">Recent Shipments</h2>
        <ShipmentTable shipments={data.recentShipments} />
      </section>
    </div>
  );
}
