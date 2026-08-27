import React from "react";
import { motion } from "motion/react";
import {
  MapPin,
  Clock,
  Wifi,
  ArrowRight,
  Utensils,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { CAFE_INFO } from "../data/cafeData";

interface HeroProps {
  onExploreMenu: () => void;
  onVisitUs: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onVisitUs }) => {
  return (
    <section
      id="home"
      className="relative pt-24 sm:pt-32 pb-16 sm:pb-20 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Copy, Geometric accents & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Geometric Tag & Line Rule */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              <span className="w-10 sm:w-12 h-[1.5px] bg-[#7C8363]" />
              <span className="text-[#7C8363] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.3em]">
                New Delhi • Connaught Place
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1
                id="hero-headline"
                className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-[#3D2B1F] leading-[1.08] tracking-tight"
              >
                Good Coffee.
                <br />
                <span className="italic font-serif opacity-90">
                  Better Moments.
                </span>
              </h1>

              <p
                id="hero-subtext"
                className="text-base sm:text-lg text-[#1F1F1F]/70 max-w-xl leading-relaxed font-light"
              >
                {CAFE_INFO.tagline}
              </p>
            </div>

            {/* Geometric Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                id="hero-explore-menu-btn"
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center gap-3 bg-[#7C8363] text-white px-8 py-4 rounded-sm text-xs font-bold uppercase tracking-widest shadow-lg shadow-[#7C8363]/20 hover:bg-[#6B7253] active:scale-[0.98] transition-all cursor-pointer"
              >
                <Utensils className="w-3.5 h-3.5" />
                <span>Explore Menu</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </button>

              <button
                id="hero-visit-us-btn"
                onClick={onVisitUs}
                className="inline-flex items-center justify-center gap-2.5 border border-[#3D2B1F]/20 text-[#3D2B1F] px-8 py-4 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-[#3D2B1F]/5 active:scale-[0.98] transition-all cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#7C8363]" />
                <span>Visit Us</span>
              </button>
            </div>

            {/* Feature Highlights Pills */}
            <div className="pt-2 border-t border-[#3D2B1F]/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {CAFE_INFO.highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-xs font-medium text-[#1F1F1F]/80"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7C8363] shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* Opening Hours & Location Quick Info Cards */}
            <div
              id="hero-info-bar"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
            >
              {/* Location Card */}
              <div className="p-4 rounded-sm bg-[#F9F7F2] border border-[#3D2B1F]/10 flex items-start gap-3">
                <div className="w-7 h-7 rounded-sm bg-[#3D2B1F] text-[#FDFCF8] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1F1F1F]/50 font-bold block mb-0.5">
                    Location
                  </span>
                  <p className="text-xs font-semibold text-[#3D2B1F]">
                    {CAFE_INFO.location.area}, {CAFE_INFO.location.city}
                  </p>
                  <p className="text-[11px] text-[#1F1F1F]/60 mt-0.5">
                    {CAFE_INFO.location.landmark}
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Inner+Circle%2C+Block+C%2C+Connaught+Place%2C+New+Delhi"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Brew & Bean Café location on Google Maps in a new tab"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7C8363] hover:text-[#3D2B1F] mt-1.5 transition-colors group cursor-pointer"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Hours Card */}
              <div className="p-4 rounded-sm bg-[#F9F7F2] border border-[#3D2B1F]/10 flex items-start gap-3">
                <div className="w-7 h-7 rounded-sm bg-[#7C8363] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1F1F1F]/50 font-bold block mb-0.5">
                    Opening Hours
                  </span>
                  <p className="text-xs font-semibold text-[#3D2B1F]">
                    {CAFE_INFO.hours.dailyShort}
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#7C8363] font-semibold mt-0.5">
                    <Wifi className="w-3 h-3" />
                    <span>Free Wi-Fi & Power Outlets</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Geometric Balanced Visuals */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            {/* Geometric Stage Container */}
            <div className="relative p-6 sm:p-10 bg-[#F9F7F2] border border-[#3D2B1F]/10 rounded-sm overflow-hidden flex items-center justify-center min-h-[460px] sm:min-h-[520px]">
              {/* Geometric Dot Matrix Pattern */}
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#3D2B1F 1.5px, transparent 1.5px)",
                  backgroundSize: "24px 24px",
                }}
              />

              {/* Asymmetrical Geometric Image Card */}
              <div className="relative w-full h-[360px] sm:h-[420px] rounded-tr-[100px] sm:rounded-tr-[120px] rounded-bl-[100px] sm:rounded-bl-[120px] overflow-hidden bg-[#3D2B1F] shadow-2xl border border-[#3D2B1F]/20">
                <img
                  id="hero-main-image"
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85"
                  alt="Artisanal pour over coffee and cozy warm cafe interior at Brew and Bean Cafe"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out opacity-90"
                  referrerPolicy="no-referrer"
                />

                {/* Geometric Gradient Veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/80 via-[#3D2B1F]/20 to-transparent pointer-events-none" />

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-white/90">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#E6EFE8] block">
                      Single-Origin Craft
                    </span>
                    <span className="font-serif text-lg font-normal text-[#FDFCF8]">
                      Micro-Roasted Daily
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#7C8363]" />
                  </div>
                </div>
              </div>

              {/* Circular Geometric Badge Overlay */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 w-48 h-48 sm:w-56 sm:h-56 bg-[#7C8363] rounded-full p-6 sm:p-7 flex flex-col justify-center items-center text-center text-white border-[8px] sm:border-[12px] border-[#F9F7F2] shadow-xl"
              >
                <span className="text-3xl sm:text-4xl font-serif mb-1 italic">
                  "Best Brew"
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-bold opacity-90">
                  2024 Delhi Awards
                </span>
              </motion.div>

              {/* Architectural Vertical Geometric Indicator Bars */}
              <div className="absolute top-1/2 right-4 sm:right-6 -translate-y-1/2 space-y-3 pointer-events-none hidden sm:block">
                <div className="h-10 w-1 bg-[#3D2B1F]/20 rounded-full" />
                <div className="h-20 w-1 bg-[#3D2B1F] rounded-full" />
                <div className="h-10 w-1 bg-[#3D2B1F]/20 rounded-full" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
