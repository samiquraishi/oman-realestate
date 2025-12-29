"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { X, MapPin, BedDouble, Bath, Square, ArrowRight, CheckCircle } from "lucide-react";
import { PropertyProps } from "./PropertyCard";

interface PropertyModalProps {
  property: PropertyProps;
  onClose: () => void;
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      
      {/* BACKDROP */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-md"
      />

      {/* MODAL CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        // Reduced max-height slightly to ensure it feels compact and minimal
        className="relative bg-white w-full max-w-5xl h-auto max-h-[650px] shadow-2xl overflow-hidden flex flex-col md:flex-row"
      >
        
        {/* CLOSE BUTTON */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-stone-900 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COL: IMAGE (Small Width - 2/5) */}
        <div className="w-full md:w-2/5 relative h-48 md:h-auto bg-stone-200">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover"
          />
        </div>

        {/* RIGHT COL: DETAILS (Large Width - 3/5) */}
        <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col h-full bg-white relative">
            
            {/* Header */}
            <div className="mb-6">
                <span className="text-gold font-bold text-xs uppercase tracking-[0.2em] mb-2 block">
                    Exclusive Listing
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-3 leading-tight">
                    {property.title}
                </h2>
                <div className="flex items-center text-stone-500 font-medium">
                    <MapPin className="w-4 h-4 mr-2 text-gold" />
                    <span className="text-sm uppercase tracking-wider">{property.location}</span>
                </div>
            </div>

            {/* Price */}
            <div className="mb-8 pb-6 border-b border-stone-100">
                <span className="font-serif text-3xl text-stone-900 block">
                    {property.price}
                    {property.type === 'rent' && <span className="text-sm text-stone-400 font-sans ml-1">/mo</span>}
                </span>
            </div>

            {/* --- NEW: Minimal Text Specs (Replaces the large grid boxes) --- */}
            <div className="flex items-center gap-6 mb-8 text-stone-700 font-medium font-serif">
                 <div className="flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-gold" />
                    <span>{property.beds} Beds</span>
                 </div>
                 <div className="text-stone-300">•</div>
                 <div className="flex items-center gap-2">
                    <Bath className="w-4 h-4 text-gold" />
                    <span>{property.baths} Baths</span>
                 </div>
                 <div className="text-stone-300">•</div>
                 <div className="flex items-center gap-2">
                     <Square className="w-4 h-4 text-gold" />
                     <span>{property.area}</span>
                 </div>
            </div>

            {/* At a Glance Highlights */}
            <div className="flex-grow mb-6">
                <h4 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-stone-900">At a Glance</h4>
                <ul className="space-y-3 text-stone-600">
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-gold mt-1 shrink-0" />
                        <span className="leading-relaxed">Premium finishings with imported Italian marble throughout the living areas.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-gold mt-1 shrink-0" />
                        <span className="leading-relaxed">Panoramic views ensuring complete privacy and abundant natural light.</span>
                    </li>
                </ul>
            </div>

            {/* Link (Pushed to bottom by flex-grow above) */}
            <div className="mt-auto flex justify-end pt-6 border-t border-transparent group-hover:border-stone-100 transition-colors">
                <a href={`/properties/${property.id}`} className="inline-flex items-center gap-2 text-stone-900 font-bold uppercase tracking-[0.2em] text-[10px] hover:text-gold transition-colors group">
                    View Full Property Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>

        </div>
      </motion.div>
    </div>
  );
}