import { GlobalHeader } from "@/components/dashboard/GlobalHeader";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { LiveTripFeed } from "@/components/dashboard/LiveTripFeed";
import { LiveMapbox } from "@/components/dashboard/LiveMapbox";
import { AnalyticsCharts } from "@/components/dashboard/AnalyticsCharts";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* 1. Global Header */}
      <GlobalHeader />

      {/* Main Workspace */}
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* 2. KPI Summary Bar (Top Row) */}
          <KpiCards />

          {/* 3. Central Workspace (Map & Charts) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[500px] rounded-xl border border-neutral-800 bg-neutral-900 shadow-sm overflow-hidden z-0 relative">
              <LiveMapbox />
            </div>
            
            <div className="bg-neutral-900 rounded-xl border border-neutral-800 shadow-sm p-6 flex flex-col">
              <h3 className="font-bold text-neutral-100 mb-4 pb-4 border-b border-neutral-800 flex items-center justify-between">
                <span>Analytics Overview</span>
                <span className="text-xs font-black text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-md border border-yellow-500/20">LIVE SYNC</span>
              </h3>
              <div className="flex-1">
                <AnalyticsCharts />
              </div>
            </div>
          </div>

          {/* 4. Footer/Bottom Section: Live Trip Feed */}
          <LiveTripFeed />
        </div>
      </main>
    </div>
  );
}