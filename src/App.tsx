import { useState } from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MenuSection } from "./components/MenuSection";
import { AboutSection } from "./components/AboutSection";
import { GallerySection } from "./components/GallerySection";
import { ReservationModal } from "./components/ReservationModal";
import { CAFE_INFO } from "./data/cafeData";

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const handleExploreMenu = () => {
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsReservationOpen(true);
    }
  };

  const handleVisitUs = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    } else {
      const heroInfo = document.getElementById("hero-info-bar");
      if (heroInfo) {
        heroInfo.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1F1F1F] flex flex-col justify-between selection:bg-[#3D2B1F] selection:text-[#FDFCF8]">
      {/* Navigation Header */}
      <Navbar onReserveClick={() => setIsReservationOpen(true)} />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onExploreMenu={handleExploreMenu} onVisitUs={handleVisitUs} />

        {/* Menu Section */}
        <MenuSection onReserveClick={() => setIsReservationOpen(true)} />

        {/* About + Why Brew & Bean Section */}
        <AboutSection />

        {/* Gallery Section */}
        <GallerySection />
      </main>

      {/* Location / Contact Area Footer Bar */}
      <footer
        id="contact"
        className="py-8 sm:py-10 px-4 sm:px-6 lg:px-12 border-t border-[#3D2B1F]/10 bg-[#FDFCF8]"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 sm:gap-14 text-center sm:text-left">
            {/* Location & Directions CTA */}
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-4 h-[1.5px] bg-[#7C8363]" />
                <span className="text-[10px] uppercase tracking-widest text-[#7C8363] font-bold">
                  Location
                </span>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#3D2B1F]">
                {CAFE_INFO.location.area}, {CAFE_INFO.location.city}
              </span>
              <span className="text-[11px] text-[#1F1F1F]/60 mt-0.5">
                {CAFE_INFO.location.landmark}
              </span>

              <div className="mt-3">
                <a
                  id="google-maps-directions-btn"
                  href="https://www.google.com/maps/search/?api=1&query=Inner+Circle%2C+Block+C%2C+Connaught+Place%2C+New+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Brew & Bean Café location on Google Maps in a new tab"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#7C8363] hover:bg-[#6b7254] text-[#FDFCF8] text-[11px] font-bold tracking-wider uppercase transition-all duration-200 shadow-2xs hover:shadow-sm cursor-pointer group"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#FDFCF8]" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3 text-[#FDFCF8]/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex items-center space-x-2 mb-1">
                <span className="w-4 h-[1.5px] bg-[#7C8363]" />
                <span className="text-[10px] uppercase tracking-widest text-[#7C8363] font-bold">
                  Opening Hours
                </span>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#3D2B1F]">
                {CAFE_INFO.hours.dailyShort}
              </span>
              <span className="text-[11px] text-[#1F1F1F]/60 mt-0.5">
                Weekdays & Weekends • Dine-in & Takeaway
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            <a
              href="#home"
              className="w-9 h-9 rounded-full border border-[#3D2B1F]/15 flex items-center justify-center text-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFCF8] text-[10px] font-bold tracking-wider transition-all"
              aria-label="Instagram"
            >
              IG
            </a>
            <a
              href="#home"
              className="w-9 h-9 rounded-full border border-[#3D2B1F]/15 flex items-center justify-center text-[#3D2B1F] hover:bg-[#3D2B1F] hover:text-[#FDFCF8] text-[10px] font-bold tracking-wider transition-all"
              aria-label="Facebook"
            >
              FB
            </a>
          </div>
        </div>
      </footer>

      {/* Table Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
