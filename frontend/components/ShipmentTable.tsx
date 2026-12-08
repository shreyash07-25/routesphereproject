import type { Shipment } from "@/lib/api";
import StatusBadge from "./StatusBadge";

// Reusable table, used on the Dashboard and the Shipments page
export default function ShipmentTable({ shipments }: { shipments: Shipment[] }) {
  if (shipments.length === 0) {
    return <p className="py-6 text-center text-sm text-slate-500">No shipments yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-4 py-3">Shipment ID</th>
            <th className="px-4 py-3">Sender</th>
            <th className="px-4 py-3">Receiver</th>
            <th className="px-4 py-3">Origin</th>
            <th className="px-4 py-3">Destination</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {shipments.map((s) => (
            <tr key={s.shipmentId} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{s.shipmentId}</td>
              <td className="px-4 py-3">{s.senderName}</td>
              <td className="px-4 py-3">{s.receiverName}</td>
              <td className="px-4 py-3">{s.origin}</td>
              <td className="px-4 py-3">{s.destination}</td>
              <td className="px-4 py-3">
                <StatusBadge status={s.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
