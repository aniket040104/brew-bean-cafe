import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Coffee, Utensils, Croissant, CakeSlice, Info } from "lucide-react";
import type { MenuCategoryType } from "../types";
import { MENU_CATEGORIES, MENU_ITEMS } from "../data/menuData";
import { MenuCard } from "./MenuCard";

interface MenuSectionProps {
  onReserveClick: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onReserveClick }) => {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryType>("coffee");

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory,
  );

  const getCategoryIcon = (category: MenuCategoryType) => {
    switch (category) {
      case "coffee":
        return <Coffee className="w-4 h-4" />;
      case "breakfast":
        return <Croissant className="w-4 h-4" />;
      case "mains":
        return <Utensils className="w-4 h-4" />;
      case "desserts":
        return <CakeSlice className="w-4 h-4" />;
    }
  };

  const currentCategoryInfo = MENU_CATEGORIES.find(
    (cat) => cat.id === activeCategory,
  );

  return (
    <section
      id="menu"
      className="relative py-20 sm:py-28 bg-[#FDFCF8] border-t border-[#3D2B1F]/10 overflow-hidden"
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
              Artisanal Selection
            </span>
            <span className="w-10 h-[1.5px] bg-[#7C8363]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-[#3D2B1F] tracking-tight">
            Our <span className="italic font-serif">Curated Menu</span>
          </h2>

          <p className="text-base sm:text-lg text-[#1F1F1F]/70 font-light max-w-xl mx-auto leading-relaxed">
            Crafted with locally roasted specialty beans, fresh organic produce,
            and pure culinary passion in Connaught Place.
          </p>
        </div>

        {/* Category Navigation Bar */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex flex-wrap items-center justify-center p-1.5 bg-[#F9F7F2] border border-[#3D2B1F]/15 rounded-full shadow-2xs gap-1 sm:gap-2"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = MENU_ITEMS.filter(
                (i) => i.category === cat.id,
              ).length;

              return (
                <button
                  key={cat.id}
                  id={`tab-${cat.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`tabpanel-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "text-[#FDFCF8]"
                      : "text-[#3D2B1F]/70 hover:text-[#3D2B1F] hover:bg-[#3D2B1F]/5"
                  }`}
                >
                  {/* Active Indicator Background Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      className="absolute inset-0 bg-[#3D2B1F] rounded-full -z-0"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-2">
                    <span
                      className={isActive ? "text-[#E6EFE8]" : "text-[#7C8363]"}
                    >
                      {getCategoryIcon(cat.id)}
                    </span>
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                        isActive
                          ? "bg-[#FDFCF8]/20 text-[#FDFCF8]"
                          : "bg-[#3D2B1F]/10 text-[#3D2B1F]/70"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Description Note */}
        {currentCategoryInfo && (
          <motion.div
            key={currentCategoryInfo.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="text-center mb-8 sm:mb-10 max-w-lg mx-auto"
          >
            <p className="text-xs sm:text-sm text-[#1F1F1F]/60 font-light italic">
              — {currentCategoryInfo.description} —
            </p>
          </motion.div>
        )}

        {/* Menu Cards Grid */}
        <div
          id={`tabpanel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="min-h-[400px]"
        >
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom Dietary Legend & Callout */}
        <div className="mt-14 sm:mt-18 pt-8 border-t border-[#3D2B1F]/10 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#F9F7F2] p-6 rounded-sm border">
          {/* Left: Dietary Info & Allergy Notice */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
            <div className="w-8 h-8 rounded-sm bg-[#7C8363] text-white flex items-center justify-center shrink-0">
              <Info className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center sm:justify-start gap-4 text-xs font-semibold text-[#3D2B1F]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 border border-[#2E7D32] rounded-xs flex items-center justify-center p-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
                  </span>
                  100% Vegetarian Options
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 border border-[#8D6E63] rounded-xs flex items-center justify-center p-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8D6E63]" />
                  </span>
                  Contains Farm Eggs
                </span>
              </div>
              <p className="text-[11px] text-[#1F1F1F]/60 font-light">
                Prices are inclusive of all applicable taxes. Please notify our
                baristas regarding any specific nut or dairy allergies.
              </p>
            </div>
          </div>

          {/* Right: Table Reservation Prompt */}
          <div className="shrink-0 flex items-center gap-3">
            <button
              onClick={onReserveClick}
              className="bg-[#3D2B1F] text-[#FDFCF8] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#1F1F1F] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
            >
              Reserve a Table to Dine
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
