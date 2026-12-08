import { Globe } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex h-14 items-center gap-2 border-b border-slate-200 bg-slate-900 px-4 text-white">
      <Globe size={22} className="text-blue-400" />
      <span className="text-lg font-semibold tracking-tight">RouteSphere</span>
      <span className="hidden text-sm text-slate-400 sm:inline">Logistics &amp; Shipment Management</span>
    </header>
  );
}
