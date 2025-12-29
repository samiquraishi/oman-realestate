"use client";

import { useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState("buy");

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* SHARP TABS - Architectural Look */}
      <div className="flex justify-start mb-0">
        {["buy", "rent", "commercial"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
              activeTab === tab
                ? "bg-white text-stone-900"
                : "bg-stone-900/80 text-white hover:bg-stone-900 backdrop-blur-sm"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* SHARP SEARCH INPUT BAR */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white flex flex-col md:flex-row shadow-2xl"
      >
        {/* Location Input */}
        <div className="flex-1 flex items-center px-6 h-20 border-b md:border-b-0 md:border-r border-stone-100 group focus-within:bg-stone-50 transition-colors">
          <MapPin className="w-5 h-5 text-stone-400 mr-4 group-focus-within:text-gold transition-colors" />
          <div className="w-full">
            <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Location</label>
            <input
              type="text"
              placeholder="City, Community, or Address"
              className="w-full bg-transparent outline-none text-stone-900 placeholder:text-stone-300 font-medium text-lg"
            />
          </div>
        </div>
        
        {/* Property Type Dropdown (Visual Only) */}
        <div className="w-full md:w-64 flex items-center px-6 h-20 border-b md:border-b-0 md:border-r border-stone-100 cursor-pointer hover:bg-stone-50 transition-colors group">
            <div className="w-full">
                <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">Property Type</label>
                <div className="flex justify-between items-center">
                    <span className="text-stone-900 font-medium text-lg">All Types</span>
                    <ChevronDown className="w-4 h-4 text-stone-300 group-hover:text-gold transition-colors" />
                </div>
            </div>
        </div>

        {/* Search Button - Sharp Block */}
        <button className="h-20 px-10 bg-stone-900 hover:bg-gold text-white font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3">
          <Search className="w-5 h-5" />
          <span>Search</span>
        </button>
      </motion.div>
    </div>
  );
}