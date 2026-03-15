"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from "recharts";
import { useLiveUpdates } from "@/hooks/useLiveUpdates";

export function AnalyticsCharts() {
  const { liveTrips } = useLiveUpdates();

  const vehicleDist = liveTrips.reduce((acc, trip) => {
    acc[trip.vehicleType] = (acc[trip.vehicleType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const donutData = Object.entries(vehicleDist).map(([name, value]) => ({ name, value }));
  const COLORS = ['#EAB308', '#FBBF24', '#FDE047'];

  const paymentDist = liveTrips.reduce((acc, trip) => {
    acc[trip.paymentMode] = (acc[trip.paymentMode] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const barData = Object.entries(paymentDist).map(([name, value]) => ({ name, value }));

  return (
    <div className="h-full w-full flex flex-col justify-between py-2">
      <div className="h-[200px] w-full">
        <h4 className="text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Vehicle Distribution</h4>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              animationDuration={500}
            >
              {donutData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: '1px solid #262626', backgroundColor: '#171717', color: '#fff', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="h-[180px] w-full mt-6">
        <h4 className="text-xs font-bold text-neutral-400 mb-4 uppercase tracking-wider">Payment Modes</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
            <XAxis dataKey="name" tick={{fontSize: 12, fill: '#a3a3a3'}} axisLine={false} tickLine={false} />
            <YAxis tick={{fontSize: 12, fill: '#a3a3a3'}} axisLine={false} tickLine={false} />
            <Tooltip 
              cursor={{fill: '#262626'}}
              contentStyle={{ borderRadius: '8px', border: '1px solid #262626', backgroundColor: '#171717', color: '#fff', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' }}
            />
            <Bar dataKey="value" fill="#EAB308" radius={[4, 4, 0, 0]} animationDuration={500} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
