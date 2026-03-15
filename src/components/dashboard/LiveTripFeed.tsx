"use client";

import { useLiveUpdates } from "@/hooks/useLiveUpdates";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export function LiveTripFeed() {
  const { liveTrips } = useLiveUpdates();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "In-Progress": return "bg-neutral-800 text-neutral-300 border-neutral-700";
      case "Cancelled": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "";
    }
  };

  return (
    <div className="bg-neutral-900 rounded-xl border border-neutral-800 shadow-sm overflow-hidden flex flex-col h-[400px]">
      <div className="px-6 py-4 border-b border-neutral-800 bg-neutral-900/50 flex justify-between items-center sticky top-0 z-20">
        <h3 className="font-bold text-neutral-100">Live Trip Feed</h3>
        <span className="text-xs font-black text-yellow-500 flex items-center tracking-widest uppercase">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
          </span>
          Streaming
        </span>
      </div>
      <div className="overflow-auto flex-1 custom-scrollbar">
        <Table>
          <TableHeader className="bg-neutral-900 sticky top-0 z-10 shadow-sm">
            <TableRow className="hover:bg-transparent border-neutral-800">
              <TableHead className="w-[120px] font-bold text-neutral-400">Trip ID</TableHead>
              <TableHead className="font-bold text-neutral-400">Distance</TableHead>
              <TableHead className="font-bold text-neutral-400">Fare</TableHead>
              <TableHead className="font-bold text-neutral-400">Pickup Zone</TableHead>
              <TableHead className="font-bold text-neutral-400">Vehicle</TableHead>
              <TableHead className="font-bold text-neutral-400 hidden sm:table-cell">Payment</TableHead>
              <TableHead className="text-right font-bold text-neutral-400">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="text-sm">
            {liveTrips.map((trip) => (
              <TableRow 
                key={trip.id + trip.timestamp}
                className="hover:bg-neutral-800/50 border-neutral-800 transition-all duration-300 animate-in fade-in slide-in-from-top-4 text-neutral-300"
              >
                <TableCell className="font-medium text-neutral-100">{trip.id}</TableCell>
                <TableCell className="text-neutral-400 tabular-nums">{trip.distance}</TableCell>
                <TableCell className="font-black text-white tabular-nums">₹{trip.fare}</TableCell>
                <TableCell className="text-neutral-400">{trip.pickupZone}</TableCell>
                <TableCell className="text-neutral-400">{trip.vehicleType}</TableCell>
                <TableCell className="text-neutral-400 hidden sm:table-cell">{trip.paymentMode}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="outline" className={`font-black transition-colors ${getStatusColor(trip.status)}`}>
                    {trip.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
