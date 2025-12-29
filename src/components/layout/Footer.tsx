"use client";

import Link from "next/link";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  ArrowRight 
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 border-t border-stone-800">
      {/* Increased py-16 to py-20 for more vertical height */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Increased gap-12 to gap-16 for more breathing room between columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          
          {/* COLUMN 1: BRAND */}
          <div>
            {/* Increased mb-6 to mb-8 */}
            <Link href="/" className="inline-block mb-8">
              <span className="text-2xl font-serif font-bold text-white tracking-widest">
                AL-WIGHA
              </span>
            </Link>
            {/* Increased mb-6 to mb-8 */}
            <p className="text-sm leading-relaxed mb-8">
              Oman&apos;s premier real estate marketplace. We connect discerning buyers with exceptional properties, ensuring a seamless and exceptional experience.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-gold hover:text-white transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div>
            {/* Increased mb-6 to mb-8 */}
            <h3 className="text-white font-serif font-bold text-lg mb-8">Quick Links</h3>
            {/* Increased space-y-4 to space-y-5 */}
            <ul className="space-y-5">
              {[
                { label: "Home", href: "/" },
                { label: "Buy Property", href: "/list" },
                { label: "Rent Property", href: "/list?type=rent" },
                { label: "List Your Property", href: "/list/create" },
                { label: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="hover:text-gold transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: CONTACT */}
          <div>
             {/* Increased mb-6 to mb-8 */}
            <h3 className="text-white font-serif font-bold text-lg mb-8">Contact Us</h3>
            {/* Increased space-y-6 to space-y-8 */}
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                <span>
                  123 Luxury Avenue,<br />
                  Al Mouj, Muscat,<br />
                  Sultanate of Oman
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>+968 9900 0000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>concierge@al-wigha.com</span>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: NEWSLETTER */}
          <div>
            {/* Increased mb-6 to mb-8 */}
            <h3 className="text-white font-serif font-bold text-lg mb-8">Exclusive Updates</h3>
            <p className="text-sm mb-6">
              Subscribe to receive curated listings and market insights directly to your inbox.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
              />
              <button 
                type="submit" 
                className="w-full bg-gold text-white font-bold py-3 rounded-xl hover:bg-gold-dark transition-colors flex items-center justify-center gap-2"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* BOTTOM BAR */}
        {/* Increased mt-16 to mt-24 */}
        <div className="border-t border-stone-800 mt-24 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p>© {new Date().getFullYear()} Al-Wigha Real Estate. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}