import type { CafeInfo, NavItem } from "../types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const CAFE_INFO: CafeInfo = {
  name: "Brew & Bean Café",
  tagline:
    "Specialty coffee, fresh bites, and a relaxed space to work, meet, and unwind in the heart of Delhi.",
  location: {
    area: "Inner Circle, Block C",
    city: "Connaught Place, New Delhi",
    landmark: "Opposite Central Park Gate 2",
  },
  hours: {
    weekdays: "8:00 AM – 11:00 PM",
    weekends: "8:00 AM – 11:30 PM",
    dailyShort: "Open Daily • 8:00 AM – 11:00 PM",
  },
  highlights: [
    "Single-Origin Pour-Overs",
    "Artisanal Sourdough & Croissants",
    "Work-Friendly High-Speed Wi-Fi",
  ],
};
