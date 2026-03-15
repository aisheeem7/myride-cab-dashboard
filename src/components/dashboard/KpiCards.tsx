"use client";

import { TrendingUp, TrendingDown, Users, Car, CheckCircle, IndianRupee } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLiveUpdates } from "@/hooks/useLiveUpdates";

export function KpiCards() {
  const { stats } = useLiveUpdates();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card className="bg-neutral-900 border-neutral-800 shadow-none transition-all hover:bg-neutral-800/80 group">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-bold text-neutral-400">Total Completed Trips</CardTitle>
          <CheckCircle className="h-4 w-4 text-emerald-500 group-hover:text-yellow-500 transition-colors" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-black tabular-nums text-white tracking-tight">
            {stats.totalRides.toLocaleString()}
          </div>
          <p className="text-xs text-yellow-500 flex items-center mt-1 font-bold">
            <TrendingUp className="h-3 w-3 mr-1" /> +12.5% from yesterday
          </p>
        </CardContent>
      </Card>

      <Card className="bg-neutral-900 border-neutral-800 shadow-none transition-all hover:bg-neutral-800/80 group">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-bold text-neutral-400">Active Drivers</CardTitle>
          <Car className="h-4 w-4 text-blue-500 group-hover:text-yellow-500 transition-colors" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-black tabular-nums text-white tracking-tight">
            {stats.activeDrivers.toLocaleString()}
          </div>
          <p className="text-xs text-neutral-500 flex items-center mt-1 font-bold">
            <span className="text-yellow-500 mr-1">{stats.driversOnTrip}</span> currently on trip
          </p>
        </CardContent>
      </Card>

      <Card className="bg-neutral-900 border-neutral-800 shadow-none transition-all hover:bg-neutral-800/80 group">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-bold text-neutral-400">Total Fare Generated</CardTitle>
          <IndianRupee className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-black tabular-nums text-white tracking-tight">
            ₹{stats.revenueToday.toLocaleString()}
          </div>
          <p className="text-xs text-yellow-500 flex items-center mt-1 font-bold">
            <TrendingUp className="h-3 w-3 mr-1" /> +8.2% from last week
          </p>
        </CardContent>
      </Card>

      <Card className="bg-neutral-900 border-neutral-800 shadow-none transition-all hover:bg-neutral-800/80 group">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-bold text-neutral-400">Unique Passengers</CardTitle>
          <Users className="h-4 w-4 text-indigo-500 group-hover:text-yellow-500 transition-colors" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-black tabular-nums text-white tracking-tight">
            {stats.uniquePassengers.toLocaleString()}
          </div>
          <p className="text-xs text-neutral-500 flex items-center mt-1 font-bold">
            Cancel Rate: <span className="text-red-500 font-black ml-1">{stats.cancelRate}%</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}