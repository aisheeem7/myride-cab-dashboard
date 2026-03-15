"use client";

import dynamic from "next/dynamic";
import { useLiveUpdates } from "@/hooks/useLiveUpdates";
import "leaflet/dist/leaflet.css";

// Dynamic import for Leaflet components to fix window not defined SSR error
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);
const CircleMarker = dynamic(
  () => import("react-leaflet").then((mod) => mod.CircleMarker),
  { ssr: false }
);

export function LiveMapbox() {
  const { liveTrips } = useLiveUpdates();

  return (
    <div className="h-full w-full rounded-xl overflow-hidden relative z-0">
      <MapContainer 
        center={[22.56, 88.36]} 
        zoom={12} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {liveTrips.map((trip) => (
          <CircleMarker
            key={trip.id}
            center={[trip.lat, trip.lng]}
            radius={6}
            pathOptions={{ 
              color: trip.status === "In-Progress" ? "#3B82F6" : 
                     trip.status === "Completed" ? "#10B981" : "#EF4444",
              fillColor: trip.status === "In-Progress" ? "#3B82F6" : 
                         trip.status === "Completed" ? "#10B981" : "#EF4444",
              fillOpacity: 0.8,
              weight: 2,
            }}
          />
        ))}
      </MapContainer>
      
      {/* Legend Map Overlay */}
      <div className="absolute bottom-6 right-6 z-[1000] bg-[#0F172A]/90 backdrop-blur p-3 rounded-lg border border-slate-700 shadow-xl flex flex-col gap-2 text-xs text-white">
        <h4 className="font-semibold text-slate-300 mb-1 border-b border-slate-700 pb-1 uppercase tracking-wider text-[10px]">Live Status</h4>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div> In-Progress</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div> Completed</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div> Cancelled</div>
      </div>
    </div>
  );
}
