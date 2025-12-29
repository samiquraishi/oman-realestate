"use client";

import Image from "next/image";
import { MapPin, BedDouble, Bath, Square } from "lucide-react";

export interface PropertyProps {
  id: string | number;
  title: string;
  price: string;
  location: string;
  image: string;
  beds: number;
  baths: number;
  area: string;
  type: "sale" | "rent";
}

interface PropertyCardProps {
  property: PropertyProps;
  onClick: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group cursor-pointer w-full bg-transparent"
    >
      
      {/* IMAGE CONTAINER - CHANGED to Landscape (3:2) */}
      <div className="relative aspect-[3/2] overflow-hidden bg-stone-200 border border-transparent group-hover:border-gold transition-colors duration-300">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* HOVER OVERLAY: Stats slide up */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/90 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-end text-white">
             <div className="flex flex-col items-center gap-1">
                <BedDouble className="w-4 h-4 mb-1" />
                <span className="text-xs font-bold">{property.beds} Beds</span>
             </div>
             <div className="flex flex-col items-center gap-1">
                <Bath className="w-4 h-4 mb-1" />
                <span className="text-xs font-bold">{property.baths} Baths</span>
             </div>
             <div className="flex flex-col items-center gap-1">
                <Square className="w-4 h-4 mb-1" />
                <span className="text-xs font-bold">{property.area}</span>
             </div>
        </div>
      </div>

      {/* CONTENT BELOW IMAGE */}
      <div className="mt-4 text-left">
         <h3 className="text-lg font-serif font-medium text-stone-900 truncate">
            {property.title}
         </h3>
         <div className="flex items-center text-stone-500 text-sm mt-1">
            <MapPin className="w-3 h-3 mr-1 text-gold" />
            <span className="uppercase tracking-wide text-xs">{property.location}</span>
         </div>
      </div>
    </div>
  );
}