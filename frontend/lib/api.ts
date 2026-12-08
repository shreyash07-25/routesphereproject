"use client";

import { useEffect, useState } from "react";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type Status = "Pending" | "In Transit" | "Delivered";

export interface Shipment {
  shipmentId: string;
  senderName: string;
  receiverName: string;
  origin: string;
  destination: string;
  status: Status;
}

export interface Vehicle {
  vehicleNumber: string;
  vehicleType: string;
  driverName: string;
  available: boolean;
}

export interface DashboardStats {
  totalShipments: number;
  activeDeliveries: number;
  availableVehicles: number;
  deliveredShipments: number;
  recentShipments: Shipment[];
}

// Small helper around fetch() that throws a readable error message
export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error("Cannot reach the backend. Is it running on " + API_URL + "?");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data as T;
}

// Loads data from a GET endpoint and tracks loading / error state
export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    apiFetch<T>(path)
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return { data, setData, loading, error };
}
