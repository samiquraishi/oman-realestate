"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import HeroSearchForm from "@/components/HeroSearchForm";
import PropertyCard, { PropertyProps } from "@/components/properties/PropertyCard";
import PropertyModal from "@/components/properties/PropertyModal";
import { ArrowRight, Quote, Key, Briefcase } from "lucide-react"; // Import new icons
import Link from "next/link";

// Mock Data
const featuredProperties: PropertyProps[] = [
  {
    id: 1, title: "The Muscat Bay Villa", price: "OMR 450,000", location: "Al Mouj, Muscat",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80",
    beds: 5, baths: 6, area: "6,500 sqft", type: "sale",
  },
  {
    id: 2, title: "Downtown Skyline Loft", price: "OMR 85,000", location: "Bausher, Muscat",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
    beds: 2, baths: 2, area: "1,200 sqft", type: "sale",
  },
  {
    id: 3, title: "Qurum Heights Penthouse", price: "OMR 1,200", location: "Qurum, Muscat",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80",
    beds: 3, baths: 3, area: "2,800 sqft", type: "rent",
  },
  {
    id: 4, title: "Seaside Retreat", price: "OMR 320,000", location: "Shatti Al Qurum",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80",
    beds: 4, baths: 4, area: "4,100 sqft", type: "sale",
  },
  {
    id: 5, title: "Minimalist Desert Home", price: "OMR 150,000", location: "Muscat Hills",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80",
    beds: 3, baths: 4, area: "3,500 sqft", type: "sale",
  },
  {
    id: 6, title: "The Garden Compound", price: "OMR 900", location: "Madinat Al Ilam",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    beds: 3, baths: 3, area: "2,200 sqft", type: "rent",
  },
];

export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState<PropertyProps | null>(null);

  return (
    <div className="min-h-screen bg-stone-50 w-full relative">
      
      {/* MODAL */}
      <AnimatePresence>
        {selectedProperty && (
          <PropertyModal 
            property={selectedProperty} 
            onClose={() => setSelectedProperty(null)} 
          />
        )}
      </AnimatePresence>

      {/* --- HERO --- */}
      <section className="relative w-full min-h-screen flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-stone-100 flex items-center justify-center p-8 md:p-16 lg:p-24 relative z-10">
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="w-full max-w-xl pt-20 md:pt-0"
          >
             <div className="mb-12">
               <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
                 Premium Real Estate
               </span>
               <h1 className="text-stone-900 font-serif text-5xl md:text-6xl lg:text-7xl leading-[0.9] mb-6">
                 Curated <br />
                 <span className="italic font-light">Living.</span>
               </h1>
               <p className="text-stone-500 text-lg max-w-md leading-relaxed">
                 Discover a collection of Oman&apos;s most exceptional properties. 
                 Where architectural precision meets your lifestyle ambitions.
               </p>
             </div>
             <HeroSearchForm />
          </motion.div>
        </div>
        <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen">
          <Image
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop"
            alt="Architectural Detail"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-stone-900/10" />
        </div>
      </section>

      {/* --- VISION --- */}
      <section className="bg-stone-900 text-white py-24 px-4 border-t border-stone-800">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-gold mx-auto mb-8 opacity-50" />
          <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-8">
            &quot;Real estate is not just about transactions. <br/>
            It is about finding the <span className="text-gold italic">spaces</span> that shape your future.&quot;
          </h2>
          <div className="h-px w-24 bg-stone-700 mx-auto" />
        </div>
      </section>

      {/* --- STATS --- */}
      <section className="bg-white border-b border-stone-200 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-stone-100">
            {[
              { number: "250+", label: "Curated Listings" },
              { number: "15+", label: "Cities Covered" },
              { number: "100%", label: "Verified Quality" },
              { number: "4.9", label: "Client Rating" },
            ].map((stat, index) => (
              <div key={index} className="text-center py-16 px-4 group hover:bg-stone-50 transition-colors duration-500">
                <div className="font-serif font-medium text-4xl md:text-5xl mb-3 text-stone-900 group-hover:text-gold transition-colors">
                  {stat.number}
                </div>
                <div className="text-stone-400 font-bold text-[10px] tracking-[0.2em] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURED PROPERTIES --- */}
      <section className="py-32 bg-stone-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-20 pb-6 border-b border-stone-200">
              <span className="text-gold font-bold tracking-widest uppercase text-xs mb-2 block">
                Exclusive Portfolio
              </span>
              <h2 className="text-stone-900 font-serif text-5xl md:text-6xl leading-tight">
                Featured Residences
              </h2>
          </div>

          {/* GRID OF 6 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
            {featuredProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                onClick={() => setSelectedProperty(property)}
              />
            ))}
          </div>

          {/* NEW: CENTERED BUTTON */}
          <div className="mt-24 flex justify-center">
            <Link href="/list" className="bg-stone-900 text-white px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs hover:bg-gold transition-all duration-300">
                View More Properties
            </Link>
          </div>
        </div>
      </section>

      {/* --- NEW SECTION: CONCIERGE & ADVISORY (Replaces CTA) --- */}
      {/* --- NEW SECTION: CONCIERGE & ADVISORY --- */}
      <section className="bg-white pt-32 pb-64 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
                
                {/* Text Side */}
                <div>
                    <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-6 block">
                        Our Expertise
                    </span>
                    <h2 className="text-stone-900 font-serif text-4xl md:text-5xl leading-tight mb-8">
                        Private Client <br/> Advisory
                    </h2>
                    <p className="text-stone-500 text-lg leading-relaxed mb-10">
                        Whether you are looking to acquire a trophy asset or maximize the value of your current property, our team provides discreet, data-driven guidance tailored to your unique goals.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6">
                        <Link href="/list/sell" className="group flex items-center gap-4 border-b border-stone-200 pb-4 hover:border-gold transition-colors">
                            <div className="w-12 h-12 bg-stone-50 flex items-center justify-center text-stone-900 group-hover:bg-gold group-hover:text-white transition-colors">
                                <Key className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-lg text-stone-900">List Your Property</h4>
                                <span className="text-xs uppercase tracking-wider text-stone-400">Unlock Market Value</span>
                            </div>
                        </Link>

                        <Link href="/contact" className="group flex items-center gap-4 border-b border-stone-200 pb-4 hover:border-gold transition-colors">
                            <div className="w-12 h-12 bg-stone-50 flex items-center justify-center text-stone-900 group-hover:bg-gold group-hover:text-white transition-colors">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-serif font-bold text-lg text-stone-900">Expert Consultation</h4>
                                <span className="text-xs uppercase tracking-wider text-stone-400">Strategic Advice</span>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Image Side */}
                <div className="relative h-[600px] w-full bg-stone-100">
                    <Image 
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop"
                        alt="Consultation Meeting"
                        fill
                        className="object-cover transition-all duration-700"
                    />
                    <div className="absolute -bottom-8 -left-8 bg-stone-900 text-white p-8 max-w-xs hidden lg:block">
                        <p className="font-serif text-2xl italic leading-relaxed">
                            "Excellence is not an act, but a habit."
                        </p>
                    </div>
                </div>

            </div>
        </div>
      </section>

    </div>
  );
}