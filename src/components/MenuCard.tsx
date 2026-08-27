import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { MenuItem } from "../types";

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=700&q=80";

export const MenuCard: React.FC<MenuCardProps> = ({ item, index }) => {
  const [imgSrc, setImgSrc] = useState(item.imageUrl);

  return (
    <motion.article
      id={`menu-item-${item.id}`}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        duration: 0.35,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col justify-between bg-[#F9F7F2] border border-[#3D2B1F]/12 rounded-sm overflow-hidden hover:border-[#3D2B1F]/30 hover:shadow-lg transition-all duration-300"
    >
      {/* Top Image Stage */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#3D2B1F]/5">
        <img
          src={imgSrc}
          alt={item.name}
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          className="h-full w-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Subtle Gradient Shade for Image Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/40 via-transparent to-transparent pointer-events-none" />

        {/* Dietary Indicator (Veg / Non-Veg Standard Badge) */}
        <div
          className="absolute top-3 left-3 bg-[#FDFCF8]/95 backdrop-blur-xs px-2 py-1 rounded-sm border border-[#3D2B1F]/15 flex items-center gap-1.5 shadow-2xs"
          title={item.isVegetarian ? "Vegetarian" : "Contains Egg"}
        >
          {item.isVegetarian ? (
            <div className="w-3.5 h-3.5 border border-[#2E7D32] rounded-xs flex items-center justify-center p-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
            </div>
          ) : (
            <div className="w-3.5 h-3.5 border border-[#8D6E63] rounded-xs flex items-center justify-center p-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8D6E63]" />
            </div>
          )}
          <span className="text-[9px] uppercase tracking-wider font-bold text-[#3D2B1F]">
            {item.isVegetarian ? "Veg" : "Egg"}
          </span>
        </div>

        {/* Popular Tag */}
        {item.isPopular && (
          <div className="absolute top-3 right-3 bg-[#7C8363] text-white px-2.5 py-1 rounded-sm text-[9px] uppercase tracking-[0.2em] font-bold shadow-xs flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" />
            <span>Popular</span>
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#3D2B1F] leading-snug group-hover:text-[#7C8363] transition-colors">
              {item.name}
            </h3>
            <span className="shrink-0 font-serif text-base sm:text-lg font-bold text-[#3D2B1F] bg-[#FDFCF8] px-2.5 py-0.5 rounded-sm border border-[#3D2B1F]/10">
              ₹{item.price}
            </span>
          </div>

          <p className="text-xs sm:text-[13px] text-[#1F1F1F]/70 leading-relaxed font-light">
            {item.description}
          </p>
        </div>

        {/* Bottom subtle detail rule */}
        <div className="pt-2 border-t border-[#3D2B1F]/8 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#3D2B1F]/50 font-semibold">
          <span>Freshly Crafted</span>
          <span className="text-[#7C8363] font-bold">Connaught Place</span>
        </div>
      </div>
    </motion.article>
  );
};
