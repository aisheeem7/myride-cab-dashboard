import { Calendar, MapPin, Radio, ChevronDown } from "lucide-react";

export function GlobalHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-800 bg-black shadow-md">
      <div className="flex h-16 items-center px-6 md:px-8 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <div className="flex items-center gap-3 mr-8 cursor-pointer">
           <span className="text-2xl font-black tracking-tight text-yellow-500">MyRide</span>
        </div>

        {/* Global Filters */}
        <div className="hidden md:flex items-center gap-2 text-sm bg-neutral-900 p-1 rounded-lg border border-neutral-800">
           <button className="flex items-center px-3 py-1.5 text-neutral-300 hover:text-yellow-400 hover:bg-neutral-800 rounded-md transition-colors font-bold cursor-pointer">
              <Calendar className="mr-2 h-4 w-4 text-yellow-500" />
              Today
           </button>
           <div className="w-px h-4 bg-neutral-700" />
           <button className="flex items-center px-3 py-1.5 text-neutral-300 hover:text-yellow-400 hover:bg-neutral-800 rounded-md transition-colors font-bold">
              <MapPin className="mr-2 h-4 w-4 text-yellow-500" />
              All Zones
              <ChevronDown className="ml-2 h-4 w-4 opacity-50 text-yellow-500" />
           </button>
        </div>

        <div className="flex-1" />

        {/* Status indicator */}
        <div className="flex items-center space-x-2 bg-yellow-500/10 text-yellow-500 px-3 py-1.5 rounded-full border border-yellow-500/20 shadow-inner">
          <Radio className="h-4 w-4 animate-pulse" />
          <span className="text-xs font-black tracking-widest uppercase">Live Connection</span>
        </div>
      </div>
    </header>
  );
}
