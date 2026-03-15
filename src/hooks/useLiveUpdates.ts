"use client";

import { useState, useEffect } from "react";
import { MOCK_STATS, RECENT_TRIPS, DashboardStats, Trip } from "@/lib/mock-data/trips";

export function useLiveUpdates() {
  const [stats, setStats] = useState<DashboardStats>(MOCK_STATS);
  const [liveTrips, setLiveTrips] = useState<Trip[]>(RECENT_TRIPS);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        totalRides: prev.totalRides + Math.floor(Math.random() * 3),
        activeDrivers: prev.activeDrivers + (Math.random() > 0.5 ? 1 : -1),
        driversOnTrip: prev.driversOnTrip + (Math.random() > 0.6 ? 1 : -1),
        revenueToday: prev.revenueToday + Math.floor(Math.random() * 500),
      }));

      // Simulate a new trip arriving randomly
      if (Math.random() > 0.4) {
         setLiveTrips((prev) => {
            const newTrip: Trip = {
               id: `MR-${Math.floor(10000 + Math.random() * 90000)}`,
               distance: `${(Math.random() * 15 + 1).toFixed(1)} km`,
               fare: Math.floor(Math.random() * 400 + 100),
               pickupZone: ["Airport Terminal 1", "Park Street", "Salt Lake Sector V", "Howrah Station", "New Town", "Ballygunge", "Jadavpur"][Math.floor(Math.random() * 7)],
               status: "In-Progress",
               vehicleType: (["Auto", "Sedan", "SUV"] as const)[Math.floor(Math.random() * 3)],
               paymentMode: (["UPI", "Cash", "Card"] as const)[Math.floor(Math.random() * 3)],
               // Generate lat/lng somewhat close to Kolkata bounds
               lat: 22.57 + (Math.random() - 0.5) * 0.1,
               lng: 88.36 + (Math.random() - 0.5) * 0.1,
               timestamp: new Date().toISOString(),
            };
            return [newTrip, ...prev].slice(0, 50); // Keep last 50
         });
      }
    }, 2500); // Pulse every 2.5s

    return () => clearInterval(interval);
  }, []);

  return { stats, liveTrips };
}
