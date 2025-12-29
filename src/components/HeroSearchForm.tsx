"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // Import router
import { MapPin, DollarSign, Star, Calendar, Search, ChevronDown, Link } from "lucide-react";

export default function HeroSearchForm() {
  const [activeTab, setActiveTab] = useState("buy");
  const router = useRouter(); 

  const handleSearch = () => {
    // Redirects to the general properties list page
    router.push("/properties");
  };

  return (
    <div className="bg-white border border-stone-200 shadow-2xl w-full max-w-md">
      {/* 1. TABS */}
      <div className="grid grid-cols-2 border-b border-stone-100">
        {["buy", "rent"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              activeTab === tab
                ? "bg-stone-900 text-white"
                : "bg-white text-stone-400 hover:bg-stone-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 2. FORM */}
      <div className="p-8 flex flex-col gap-6">
        
        {/* Location */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-3 h-3" /> Location
          </label>
          <input
            type="text"
            placeholder="City, District, or Project"
            className="w-full border-b border-stone-300 py-2 text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-[#D4AF37] transition-colors font-medium rounded-none"
          />
        </div>

        {/* Budget & Rating */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-2">
              <DollarSign className="w-3 h-3" /> Budget
            </label>
            <div className="relative group">
               <select className="w-full appearance-none bg-transparent border-b border-stone-300 py-2 text-stone-900 focus:outline-none focus:border-[#D4AF37] font-medium rounded-none cursor-pointer">
                 <option>Any Price</option>
                 <option>10k - 50k</option>
                 <option>50k - 100k</option>
                 <option>100k+</option>
               </select>
               <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-2">
              <Star className="w-3 h-3" /> Rating
            </label>
            <div className="relative">
               <select className="w-full appearance-none bg-transparent border-b border-stone-300 py-2 text-stone-900 focus:outline-none focus:border-[#D4AF37] font-medium rounded-none cursor-pointer">
                 <option>4.0+</option>
                 <option>4.5+</option>
                 <option>Exclusive</option>
               </select>
               <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-2">
            <Calendar className="w-3 h-3" /> Availability
          </label>
            <div className="relative">
               <select className="w-full appearance-none bg-transparent border-b border-stone-300 py-2 text-stone-900 focus:outline-none focus:border-[#D4AF37] font-medium rounded-none cursor-pointer">
                 <option>Ready to Move</option>
                 <option>Under Construction</option>
                 <option>Within 3 Months</option>
               </select>
               <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 pointer-events-none" />
            </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleSearch}
          className="mt-4 w-full bg-[#D4AF37] hover:bg-[#b5952f] text-white font-bold py-4 uppercase tracking-[0.2em] text-xs transition-all duration-300 flex items-center justify-center gap-2 group"
        >
          Search Properties
          <Search className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        
       
      </div>
    </div>
  );
}