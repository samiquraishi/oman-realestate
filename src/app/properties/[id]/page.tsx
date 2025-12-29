"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  MapPin, Bed, Bath, Square, CheckCircle2, Share2, Heart, Calendar,
  Phone, ShieldCheck, Home, ChevronRight, X, ChevronLeft
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// --- MOCK DATA ---
const property = {
  id: "1",
  title: "Al-Mouj Marina Luxury Villa",
  price: "OMR 450,000",
  address: "Way 404, Al Mouj, Muscat",
  type: "Villa",
  status: "For Sale",
  description: "Experience the epitome of luxury living in this stunning waterfront villa. Featuring panoramic views of the marina, this property offers bespoke interiors, a private infinity pool, and direct access to the private beach. Meticulously designed with marble flooring and smart home integration.",
  specs: { beds: 5, baths: 6, area: "6,500 sqft", furnished: "Fully Furnished", parking: "3 Covered Spots" },
  amenities: [ "Private Pool", "Marina View", "Smart Home System", "Maid's Room", "Private Parking", "Gym Access", "24/7 Security", "Central AC", "Private Garden", "BBQ Area" ],
  images: [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2671&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2670&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop"
  ],
  agent: {
    name: "Ahmed Al-Sayed",
    role: "Senior Property Consultant",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2574&auto=format&fit=crop",
    verified: true
  }
};

export default function PropertyDetailsPage() {
  const [isSaved, setIsSaved] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // --- LIGHTBOX LOGIC ---
  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === property.images.length - 1 ? 0 : prev! + 1));
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? property.images.length - 1 : prev! - 1));
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  return (
    // Changed pb-20 to pb-40 to push the footer down globally without breaking grid alignment
    <main className="min-h-screen bg-white pt-24 pb-40">

      {/* --- LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-900/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button 
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-50"
            >
              <X className="w-8 h-8" />
            </button>

            <button onClick={prevImage} className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors p-2 z-50">
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button onClick={nextImage} className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors p-2 z-50">
              <ChevronRight className="w-10 h-10" />
            </button>

            <motion.div 
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-full max-w-6xl max-h-[85vh]"
            >
              <Image 
                src={property.images[lightboxIndex]} 
                alt="Enlarged View" 
                fill 
                className="object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HEADER SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-stone-500 mb-8">
          <Link href="/" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
             <Home className="w-3 h-3" /> Home
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-300" />
          <Link href="/properties" className="hover:text-[#D4AF37] transition-colors">
             Properties
          </Link>
          <ChevronRight className="w-3 h-3 text-stone-300" />
          <span className="text-stone-900 font-bold truncate max-w-[150px] md:max-w-none">
            {property.title}
          </span>
        </div>

        {/* Title & Actions Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-stone-200 pb-8">
          
          <div className="space-y-4 max-w-3xl">
            {/* Status & Location Tags */}
            <div className="flex flex-wrap items-center gap-3">
               <span className="bg-stone-900 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                 {property.status}
               </span>
               <div className="flex items-center gap-1 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-3 h-3" />
                  {property.address}
               </div>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl md:text-5xl font-serif text-stone-900 leading-tight">
               {property.title}
            </h1>
          </div>

          {/* Price & Actions */}
          <div className="flex flex-col gap-4 lg:items-end min-w-max">
             {/* PRICE: font-normal */}
             <div className="text-3xl font-serif font-normal text-stone-900">
               {property.price}
             </div>
             
             <div className="flex gap-3">
               {/* SAVE BUTTON: rounded-md */}
               <button 
                 onClick={() => setIsSaved(!isSaved)}
                 className={`group flex items-center gap-2 px-6 py-3 border transition-all duration-300 text-xs font-bold uppercase tracking-wider rounded-md ${
                   isSaved 
                     ? "bg-red-50 border-red-200 text-red-500" 
                     : "border-stone-200 text-stone-900 hover:border-stone-900 bg-white"
                 }`}
               >
                 <Heart className={`w-4 h-4 transition-transform group-hover:scale-110 ${isSaved ? "fill-current" : ""}`} />
                 {isSaved ? "Saved" : "Save"}
               </button>

               {/* SHARE BUTTON: rounded-md */}
               <button className="group flex items-center gap-2 px-6 py-3 border border-stone-200 text-stone-900 text-xs font-bold uppercase tracking-wider hover:border-stone-900 transition-all bg-white rounded-md">
                 <Share2 className="w-4 h-4 transition-transform group-hover:scale-110" />
                 Share
               </button>
             </div>
          </div>

        </div>
      </div>

      {/* --- IMAGE GALLERY --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[500px] md:h-[600px] overflow-hidden">
          
          {/* Main Large Image */}
          <div 
            onClick={() => setLightboxIndex(0)} 
            className="md:col-span-2 md:row-span-2 relative bg-black group cursor-pointer"
          >
            <Image 
              src={property.images[0]} 
              alt="Main View" 
              fill
              className="object-cover transition-opacity duration-500 group-hover:opacity-80" 
            />
          </div>
          
          {/* Secondary Images */}
          {property.images.slice(1, 5).map((img, index) => (
             <div 
                key={index} 
                onClick={() => setLightboxIndex(index + 1)} 
                className="relative bg-black group cursor-pointer hidden md:block"
             >
                <Image 
                  src={img} 
                  alt="Interior" 
                  fill
                  className="object-cover transition-opacity duration-500 group-hover:opacity-80" 
                />
             </div>
          ))}
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: Details (Span 8) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Quick Stats Bar */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 p-6 bg-stone-50 rounded-none border border-stone-100">
              <div className="text-center sm:text-left">
                <div className="text-stone-400 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1 justify-center sm:justify-start">
                    <Bed className="w-3 h-3" /> Bedrooms
                </div>
                <div className="font-serif text-xl font-bold text-stone-900">{property.specs.beds}</div>
              </div>
              <div className="text-center sm:text-left border-l border-stone-200 pl-4">
                <div className="text-stone-400 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1 justify-center sm:justify-start">
                    <Bath className="w-3 h-3" /> Bathrooms
                </div>
                <div className="font-serif text-xl font-bold text-stone-900">{property.specs.baths}</div>
              </div>
              <div className="text-center sm:text-left border-l border-stone-200 pl-4">
                <div className="text-stone-400 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1 justify-center sm:justify-start">
                    <Square className="w-3 h-3" /> Area
                </div>
                <div className="font-serif text-xl font-bold text-stone-900">{property.specs.area}</div>
              </div>
              <div className="hidden sm:block text-left border-l border-stone-200 pl-4 col-span-2">
                <div className="text-stone-400 text-[10px] uppercase tracking-widest mb-1">Status</div>
                <div className="font-serif text-sm font-bold text-stone-900 mt-1">{property.specs.furnished}</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">About this property</h2>
              <p className="text-stone-600 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="border-t border-stone-100 pt-10">
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-4">
                {property.amenities.map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 bg-white border border-stone-100 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="text-stone-700 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* MAP SECTION */}
            {/* Removed mb-20 to fix alignment */}
            <div className="border-t border-stone-100 pt-10">
              <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6">Location</h2>
              {/* Map image: Google map screenshot style, no grayscale, rounded-lg */}
              <div className="w-full h-96 bg-stone-100 border border-stone-200 relative group overflow-hidden ">
                <Image 
                    src="/demomap.png"
                    alt="Map Location"
                    fill
                    className="object-cover transition-all duration-700"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Agent Card */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-24 space-y-6">
              
              {/* Agent Box - rounded-2xl */}
              <div className="bg-white border border-stone-200 shadow-xl shadow-stone-200/50 p-6 overflow-hidden relative rounded-2xl">
                {/* Solid Gold Line */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#D4AF37]" />
                
                <div className="flex items-center gap-4 mb-6 mt-2">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-stone-200 relative overflow-hidden ring-2 ring-stone-100">
                        <Image 
                            src={property.agent.image}
                            alt="Agent"
                            fill
                            className="object-cover"
                        />
                    </div>
                    {property.agent.verified && (
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                            <ShieldCheck className="w-5 h-5 text-[#D4AF37] fill-current" />
                        </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">{property.agent.name}</h3>
                    <p className="text-sm text-stone-500">{property.agent.role}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full py-4 bg-stone-900 text-white font-bold hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 group rounded-md">
                    <Phone className="w-4 h-4" />
                    <span className="group-hover:hidden">Show Phone Number</span>
                    <span className="hidden group-hover:block">+968 9900 1234</span>
                  </button>
                  <button className="w-full py-4 bg-white border-2 border-stone-100 text-stone-900 font-bold hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors flex items-center justify-center gap-2 rounded-md">
                    <Calendar className="w-4 h-4" />
                    Book a Viewing
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t border-stone-100">
                    <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Send a Message</div>
                    <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Your Name" className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] rounded-md" />
                        <input type="email" placeholder="Your Email" className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] rounded-md" />
                        <input type="tel" placeholder="Your Phone" className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] rounded-md" />
                        <textarea placeholder="I am interested in this property..." rows={3} className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] resize-none rounded-md"></textarea>
                        <button className="w-full py-3 bg-[#D4AF37] text-white font-bold hover:bg-[#b5952f] transition-colors rounded-md">
                            Send Enquiry
                        </button>
                    </form>
                </div>
              </div>

              {/* Safety/Trust Banner - rounded-2xl */}
              <div className="bg-stone-50 p-4 flex gap-3 items-start border border-stone-100 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                <div>
                    <h4 className="text-sm font-bold text-stone-900">Verified Listing</h4>
                    <p className="text-xs text-stone-500 mt-1">This property has been verified by Al-Wigha field agents for authenticity.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}