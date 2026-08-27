import React, { useState, useEffect } from "react";
import { Menu as MenuIcon, X, Calendar, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_ITEMS } from "../data/cafeData";

interface NavbarProps {
  onReserveClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReserveClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setActiveSection(targetId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#3D2B1F]/10 shadow-xs py-3.5"
          : "bg-[#FDFCF8]/80 backdrop-blur-xs border-b border-[#3D2B1F]/5 py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            id="brand-logo"
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none min-w-0 mr-2 sm:mr-0 shrink"
          >
            <div className="w-8 h-8 bg-[#3D2B1F] rounded-lg flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
              <div className="w-4 h-4 border-2 border-[#FDFCF8] rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#7C8363] rounded-full" />
              </div>
            </div>
            <div className="min-w-0">
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#3D2B1F] block leading-none truncate">
                Brew & Bean Café
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.25em] font-bold text-[#7C8363] block mt-1 truncate">
                Connaught Place • New Delhi
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            id="desktop-nav"
            className="hidden md:flex items-center space-x-6 lg:space-x-8 text-[11px] font-bold uppercase tracking-[0.2em]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  id={`nav-link-${item.label.toLowerCase()}`}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`pb-1 transition-all ${
                    isActive
                      ? "text-[#3D2B1F] border-b-2 border-[#3D2B1F]"
                      : "text-[#3D2B1F]/60 hover:text-[#3D2B1F] border-b-2 border-transparent"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Action */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="navbar-reserve-btn"
              type="button"
              onClick={onReserveClick}
              className="bg-[#3D2B1F] text-[#FDFCF8] px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#1F1F1F] transition-all shadow-sm active:scale-[0.98] cursor-pointer"
            >
              Reserve a Table
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex md:hidden items-center gap-1.5 sm:gap-2 shrink-0 relative z-10">
            <button
              id="mobile-reserve-quick-btn"
              type="button"
              onClick={onReserveClick}
              className="px-2.5 sm:px-3 py-1.5 rounded-full bg-[#3D2B1F] text-[#FDFCF8] text-[10px] font-bold uppercase tracking-wider min-h-[36px] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              title="Reserve a Table"
            >
              Reserve
            </button>
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg text-[#3D2B1F] hover:bg-[#3D2B1F]/5 active:bg-[#3D2B1F]/10 transition-colors flex items-center justify-center focus:outline-none cursor-pointer"
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu-drawer"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#FDFCF8] border-b border-[#3D2B1F]/10 shadow-xl overflow-hidden max-h-[calc(100vh-80px)] overflow-y-auto relative z-50"
          >
            <div className="px-4 sm:px-6 pt-3 pb-6 space-y-2.5">
              <div className="p-3 bg-[#F9F7F2] border border-[#3D2B1F]/5 rounded-sm mb-2">
                <div className="flex items-center space-x-2">
                  <span className="w-5 h-[1.5px] bg-[#7C8363]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7C8363]">
                    Connaught Place
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#3D2B1F] mt-1">
                  Daily: 08:00 AM — 11:00 PM
                </p>
              </div>

              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <a
                    key={item.label}
                    id={`mobile-nav-link-${item.label.toLowerCase()}`}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center min-h-[44px] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors rounded-sm cursor-pointer ${
                      isActive
                        ? "bg-[#3D2B1F] text-[#FDFCF8]"
                        : "text-[#3D2B1F]/70 hover:bg-[#3D2B1F]/5 hover:text-[#3D2B1F]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-2">
                <button
                  id="mobile-menu-reserve-btn"
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onReserveClick();
                  }}
                  className="w-full min-h-[44px] flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#3D2B1F] text-[#FDFCF8] font-bold text-xs uppercase tracking-widest hover:bg-[#1F1F1F] active:scale-[0.99] transition-all cursor-pointer shadow-sm"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#7C8363]" />
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
