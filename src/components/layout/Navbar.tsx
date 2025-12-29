"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Menu, Search, User, ChevronDown } from "lucide-react";

// --- NAVIGATION DATA CONFIGURATION ---
const navConfig = [
  {
    label: "Buyer",
    href: "/list?type=buy", 
    subItems: [
      { label: "Search Homes", href: "/list?type=buy" },
      { label: "New Projects", href: "/projects" },
      { label: "Plot & Land", href: "/list?category=plot" },
      { label: "Commercial", href: "/list?type=commercial" },
      { label: "Foreclosures", href: "/foreclosures" },
    ],
  },
  {
    label: "Tenant",
    href: "/list?type=rent",
    subItems: [
      { label: "Rental Homes", href: "/list?type=rent" },
      { label: "Luxury Villas", href: "/list?category=villa&type=rent" },
      { label: "Apartments", href: "/list?category=apartment&type=rent" },
      { label: "Short Term", href: "/list?duration=short" },
    ],
  },
  {
    label: "Owner",
    href: "/owner",
    subItems: [
      { label: "List Property", href: "/list/create" },
      { label: "Property Valuation", href: "/valuation" },
      { label: "Find an Agent", href: "/agents" },
      { label: "Management Services", href: "/management" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    subItems: [
      { label: "Home Loans", href: "/loans" },
      { label: "Legal Services", href: "/legal" },
      { label: "Interiors", href: "/interiors" },
      { label: "Movers & Packers", href: "/movers" },
    ],
  },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  
  const currentUser = null; 

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="relative z-50">
      <div className="fixed top-0 left-0 w-full bg-white border-b border-stone-100 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 3-Column Layout */}
          <div className="flex items-center justify-between h-20">
            
            {/* COLUMN 1: LOGO */}
            <div className="flex-1 flex justify-start">
              <Link href="/" className="group flex items-center gap-2">
                <span className="text-2xl font-serif font-bold tracking-widest text-stone-900">
                  AL-WIGHA
                </span>
              </Link>
            </div>

            {/* COLUMN 2: CENTER NAV */}
            <nav className="hidden md:flex items-center gap-8 h-full">
              {navConfig.map((item) => (
                <div
                  key={item.label}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onMouseLeave={() => setHoveredNav(null)}
                >
                  <button className="flex items-center gap-1 text-sm font-medium tracking-wide text-stone-600 hover:text-stone-900 transition-colors h-full">
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${hoveredNav === item.label ? "rotate-180" : ""}`} />
                  </button>

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {hoveredNav === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -15 }} // Changed from 10 to -15
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}    // Changed from 10 to -15
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-56 bg-white border border-stone-100 shadow-xl rounded-b-xl overflow-hidden py-2"
                      >
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            className="block px-4 py-3 text-sm text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors text-left"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* COLUMN 3: RIGHT ACTIONS */}
            <div className="flex-1 flex justify-end items-center gap-4">
              {currentUser ? (
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-sm font-medium text-stone-800 hover:text-stone-600 transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/list"
                    className="p-2 rounded-full transition-colors hidden md:flex text-stone-600 hover:bg-stone-100"
                  >
                    <Search className="w-5 h-5" />
                  </Link>
                  
                  <div className="hidden md:flex items-center gap-4">
                    <Link
                      href="/login"
                      className="text-sm font-semibold text-stone-800 hover:text-stone-600 transition-colors"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/signup"
                      className="text-sm px-6 py-2.5 rounded-full transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 bg-stone-900 text-white hover:bg-stone-800"
                    >
                      Sign up
                    </Link>
                  </div>
                </>
              )}

              {/* MOBILE MENU TOGGLE */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-lg transition-colors text-stone-800 hover:bg-stone-100"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 w-[85%] max-w-sm h-full bg-white z-50 shadow-2xl overflow-y-auto md:hidden border-l border-stone-200"
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-xl font-serif font-bold text-stone-900">Menu</span>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 rounded-full hover:bg-stone-100 transition-colors"
                  >
                    <X className="w-6 h-6 text-stone-500" />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {navConfig.map((item) => (
                    <div key={item.label} className="flex flex-col gap-3">
                      <div className="font-serif font-bold text-lg text-stone-900 border-b border-stone-100 pb-2">
                        {item.label}
                      </div>
                      <div className="flex flex-col gap-2 pl-2">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            onClick={() => setIsMenuOpen(false)}
                            className="text-stone-600 hover:text-stone-900 py-1 text-sm font-medium"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </nav>

                <div className="mt-auto border-t border-stone-100 pt-8 flex flex-col gap-4">
                    {!currentUser && (
                        <>
                        <Link
                            href="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className="w-full py-3 text-center rounded-xl text-stone-600 font-semibold hover:bg-stone-50 transition-colors"
                        >
                            Log in
                        </Link>
                        <Link
                            href="/signup"
                            onClick={() => setIsMenuOpen(false)}
                            className="w-full py-3 text-center rounded-xl bg-stone-900 text-white font-semibold shadow-md hover:bg-stone-800 transition-colors"
                        >
                            Sign up
                        </Link>
                        </>
                    )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}