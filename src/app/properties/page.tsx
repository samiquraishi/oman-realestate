"use client";

import { useState } from "react";
import { 
  SlidersHorizontal, ChevronDown, MapPin, ChevronRight, Home, 
  Check, X 
} from "lucide-react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

import PropertyCard, { PropertyProps } from "@/components/properties/PropertyCard"; 
import PropertyModal from "@/components/properties/PropertyModal";

// --- MOCK DATA ---
const PROPERTIES: PropertyProps[] = [
  { id: 1, title: "The Muscat Bay Villa", price: "OMR 450,000", location: "Al Mouj, Muscat", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80", beds: 5, baths: 6, area: "6,500 sqft", type: "sale" },
  { id: 2, title: "Downtown Skyline Loft", price: "OMR 85,000", location: "Bausher, Muscat", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80", beds: 2, baths: 2, area: "1,200 sqft", type: "sale" },
  { id: 3, title: "Qurum Heights Penthouse", price: "OMR 1,200", location: "Qurum, Muscat", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80", beds: 3, baths: 3, area: "2,800 sqft", type: "rent" },
  { id: 4, title: "Seaside Retreat", price: "OMR 320,000", location: "Shatti Al Qurum", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80", beds: 4, baths: 4, area: "4,100 sqft", type: "sale" },
  { id: 5, title: "Minimalist Desert Home", price: "OMR 150,000", location: "Muscat Hills", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80", beds: 3, baths: 4, area: "3,500 sqft", type: "sale" },
  { id: 6, title: "The Garden Compound", price: "OMR 900", location: "Madinat Al Ilam", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80", beds: 3, baths: 3, area: "2,200 sqft", type: "rent" },
];

export default function PropertiesListPage() {
  const [selectedProperty, setSelectedProperty] = useState<PropertyProps | null>(null);
  
  // State for Dropdowns
  const [activeSort, setActiveSort] = useState("Newest");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    // ADJUSTED SPACING: Increased top padding for better breathing room
    <div className="min-h-screen bg-stone-50 pt-36 pb-20 relative">
      
      {/* MODAL */}
      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal 
            property={selectedProperty} 
            onClose={() => setSelectedProperty(null)} 
          />
        )}
      </AnimatePresence>

      {/* === HERO SECTION === */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-stone-500 mb-8">
            <Link href="/" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
               <Home className="w-3 h-3" /> Home
            </Link>
            <ChevronRight className="w-3 h-3 text-stone-300" />
            <span className="text-stone-900 font-bold">Properties</span>
          </div>

          {/* Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-end border-b border-stone-200 pb-8 gap-6">
            <div>
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-3">
                 <MapPin className="w-4 h-4" />
                 <span>Muscat, Oman</span>
              </div>
              {/* CHANGED TITLE */}
              <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
                Exclusive Properties
              </h1>
            </div>
            
            {/* Count Display */}
            <div className="mb-2">
               <p className="text-stone-500 text-sm">
                 Showing <span className="font-bold text-stone-900">{PROPERTIES.length}</span> results
               </p>
            </div>
          </div>
      </div>

      {/* === STICKY TOOLBAR === */}
      <div className="sticky top-20 z-20 bg-stone-50/95 backdrop-blur-md border-b border-stone-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
           <div className="flex flex-col md:flex-row justify-end items-center py-4 gap-4">
              
              {/* REMOVED "All Listings" BUTTON from here */}

              {/* Right: Controls */}
              <div className="flex items-center gap-4 relative w-full md:w-auto justify-between md:justify-end">
                 
                 {/* FILTER BUTTON */}
                 <div className="relative">
                    <button 
                      onClick={() => { setIsFilterOpen(!isFilterOpen); setIsSortOpen(false); }}
                      className={`flex items-center gap-2 px-5 py-3 bg-white border ${isFilterOpen ? "border-[#D4AF37] text-[#D4AF37]" : "border-stone-200 text-stone-600"} text-xs font-bold uppercase tracking-wider hover:border-stone-900 transition-all`}
                    >
                        <SlidersHorizontal className="w-3 h-3" />
                        Filters
                    </button>

                    {/* Filter Panel */}
                    <AnimatePresence>
                      {isFilterOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 md:right-auto md:left-0 top-full mt-2 w-72 bg-white border border-stone-100 shadow-xl p-6 z-30"
                        >
                           <div className="space-y-6">
                              <div>
                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-3">Price Range</h4>
                                <div className="space-y-3">
                                  {["Any Price", "Under 100k", "100k - 500k", "500k+"].map((price) => (
                                      <label key={price} className="flex items-center gap-3 text-sm text-stone-600 cursor-pointer hover:text-[#D4AF37]">
                                        <div className="w-4 h-4 border border-stone-300 rounded-none flex items-center justify-center"></div> 
                                        {price}
                                      </label>
                                  ))}
                                </div>
                              </div>
                              <button className="w-full bg-stone-900 text-white py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors">
                                Apply
                              </button>
                           </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </div>
                 
                 {/* SORT BUTTON */}
                 <div className="relative">
                    <button 
                      onClick={() => { setIsSortOpen(!isSortOpen); setIsFilterOpen(false); }}
                      className="flex items-center gap-2 px-5 py-3 bg-white border border-stone-200 text-stone-600 text-xs font-bold uppercase tracking-wider hover:border-stone-900 transition-all"
                    >
                        Sort: {activeSort} <ChevronDown className={`w-3 h-3 transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
                    </button>

                    {/* Sort Menu */}
                    <AnimatePresence>
                      {isSortOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 top-full mt-2 w-48 bg-white border border-stone-100 shadow-xl py-1 z-30"
                        >
                           {["Newest", "Price: Low to High", "Price: High to Low", "Featured"].map((option) => (
                             <button
                               key={option}
                               onClick={() => { setActiveSort(option); setIsSortOpen(false); }}
                               className="w-full text-left px-4 py-3 text-xs font-bold text-stone-500 hover:bg-stone-50 hover:text-stone-900 uppercase tracking-wider flex justify-between group"
                             >
                               {option}
                               {activeSort === option && <Check className="w-3 h-3 text-[#D4AF37]" />}
                             </button>
                           ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                 </div>

              </div>
           </div>
        </div>
      </div>

      {/* === LISTING GRID === */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {PROPERTIES.map((property) => (
             <div key={property.id} className="group">
                <PropertyCard 
                  property={property} 
                  onClick={() => setSelectedProperty(property)}
                /> 
             </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        <div className="mt-24 flex justify-center pb-10">
            <button className="bg-stone-900 text-white px-12 py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#D4AF37] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Load More Properties
            </button>
        </div>
      </div>

    </div>
  );
}