import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, MapPin, ExternalLink } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  alt: string;
  gridSpan: string;
  aspectClass: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "interior",
    title: "Café Exterior",
    category: "Café Exterior",
    imageUrl:
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=85",
    alt: "Charming outdoor café seating and patio exterior at Brew & Bean Café",
    gridSpan: "col-span-12 lg:col-span-7",
    aspectClass: "h-[320px] sm:h-[420px]",
    caption:
      "Open-air patio and welcoming outdoor seating designed for unhurried conversations and sunny mornings.",
  },
  {
    id: "cappuccino",
    title: "Signature Cappuccino",
    category: "Signature Coffee",
    imageUrl:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=85",
    alt: "Fresh signature cappuccino with velvety micro-foam and delicate latte art",
    gridSpan: "col-span-12 sm:col-span-6 lg:col-span-5",
    aspectClass: "h-[320px] sm:h-[420px]",
    caption:
      "Artisanal cappuccino crafted with velvety micro-foam and balanced espresso.",
  },
  {
    id: "croissant",
    title: "Artisanal Croissant",
    category: "Bakery & Pastries",
    imageUrl:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85",
    alt: "Golden flaky artisanal croissant baked to perfection",
    gridSpan: "col-span-12 sm:col-span-6 lg:col-span-4",
    aspectClass: "h-[280px] sm:h-[340px]",
    caption:
      "Freshly baked pastries with delicate, golden, buttery flaky layers.",
  },
  {
    id: "work-area",
    title: "Work & Reading Corner",
    category: "Space & Focus",
    imageUrl:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=85",
    alt: "Cozy café work table with warm sunlight, coffee, and quiet reading space",
    gridSpan: "col-span-12 sm:col-span-6 lg:col-span-4",
    aspectClass: "h-[280px] sm:h-[340px]",
    caption:
      "A relaxed, naturally lit corner ideal for reading, journaling, or quiet creative focus.",
  },
  {
    id: "barista",
    title: "Barista Craft",
    category: "Barista Craft",
    imageUrl:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85",
    alt: "Barista carefully preparing espresso at the coffee bar",
    gridSpan: "col-span-12 sm:col-span-6 lg:col-span-4",
    aspectClass: "h-[280px] sm:h-[340px]",
    caption:
      "Our passionate baristas preparing every cup with genuine care and craft.",
  },
  {
    id: "evening",
    title: "Evening Atmosphere",
    category: "Evening Atmosphere",
    imageUrl:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=85",
    alt: "Atmospheric evening lighting and intimate warm ambiance at Brew & Bean Café",
    gridSpan: "col-span-12",
    aspectClass: "h-[260px] sm:h-[360px]",
    caption:
      "Warm ambient lighting and an inviting atmosphere to relax and unwind as the evening settles in.",
  },
];

export const GallerySection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="relative py-20 sm:py-28 lg:py-32 bg-[#FDFCF8] border-t border-[#3D2B1F]/10 overflow-hidden"
    >
      {/* Subtle Geometric Background Watermark */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#3D2B1F 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center space-x-3">
            <span className="w-10 h-[1.5px] bg-[#7C8363]" />
            <span className="text-[#7C8363] text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em]">
              THE SPACE
            </span>
            <span className="w-10 h-[1.5px] bg-[#7C8363]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#3D2B1F] tracking-tight">
            Made for <span className="italic font-serif">lingering.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#1F1F1F]/70 font-light max-w-xl mx-auto leading-relaxed">
            From the first morning pour to slow evenings with friends, every
            corner is designed to make you want to stay a little longer.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${item.gridSpan}`}
            >
              <div
                onClick={() => setSelectedImage(item)}
                className={`group relative ${item.aspectClass} w-full overflow-hidden rounded-sm bg-[#3D2B1F] border border-[#3D2B1F]/15 shadow-sm hover:shadow-xl hover:border-[#3D2B1F]/30 transition-all duration-300 cursor-pointer`}
              >
                {/* Photo Element */}
                <img
                  src={item.imageUrl}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Editorial Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/80 via-[#3D2B1F]/20 to-transparent pointer-events-none transition-opacity duration-300" />

                {/* Top Category Tag Badge */}
                <div className="absolute top-4 left-4 bg-[#FDFCF8]/95 backdrop-blur-xs px-3 py-1 rounded-sm border border-[#3D2B1F]/15 text-[#3D2B1F] text-[9px] uppercase tracking-[0.2em] font-bold shadow-2xs">
                  {item.category}
                </div>

                {/* Top Right Zoom Icon (Visual Cue) */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FDFCF8]/90 text-[#3D2B1F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Story & Caption Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex flex-col justify-end text-white">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#7C8363]" />
                      <h3 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#FDFCF8]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#FDFCF8]/80 font-light line-clamp-2 max-w-xl">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minimalist Bottom Space Note */}
        <div className="mt-12 sm:mt-16 text-center">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Inner+Circle%2C+Block+C%2C+Connaught+Place%2C+New+Delhi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Brew & Bean Café location on Google Maps in a new tab"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9F7F2] border border-[#3D2B1F]/10 hover:border-[#7C8363] text-xs text-[#3D2B1F] hover:text-[#7C8363] font-medium transition-all group cursor-pointer shadow-2xs"
          >
            <MapPin className="w-3.5 h-3.5 text-[#7C8363]" />
            <span>Visit us in Connaught Place • Inner Circle, New Delhi</span>
            <ExternalLink className="w-3 h-3 text-[#3D2B1F]/40 group-hover:text-[#7C8363] group-hover:translate-x-0.5 transition-all" />
          </a>
        </div>
      </div>

      {/* Clean, Lightweight Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div
            id="gallery-lightbox-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#3D2B1F]/85 backdrop-blur-xs"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#FDFCF8] border border-[#3D2B1F]/20 rounded-sm overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#3D2B1F]/80 text-[#FDFCF8] hover:bg-[#3D2B1F] transition-colors cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Large Image Frame */}
              <div className="relative max-h-[70vh] w-full bg-[#3D2B1F] overflow-hidden flex items-center justify-center">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.alt}
                  className="w-full h-full max-h-[70vh] object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption & Metadata Bar */}
              <div className="p-5 sm:p-6 bg-[#F9F7F2] border-t border-[#3D2B1F]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#7C8363]">
                      {selectedImage.category}
                    </span>
                    <span className="text-xs text-[#3D2B1F]/30">•</span>
                    <span className="text-xs font-serif font-bold text-[#3D2B1F]">
                      Brew & Bean
                    </span>
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#3D2B1F]">
                    {selectedImage.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#1F1F1F]/70 font-light max-w-2xl">
                    {selectedImage.caption}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="px-5 py-2.5 rounded-full bg-[#3D2B1F] text-[#FDFCF8] text-[11px] font-bold uppercase tracking-wider hover:bg-[#1F1F1F] transition-colors cursor-pointer"
                  >
                    Close View
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
