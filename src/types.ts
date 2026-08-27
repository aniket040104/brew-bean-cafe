export interface NavItem {
  label: string;
  href: string;
}

export type MenuCategoryType = "coffee" | "breakfast" | "mains" | "desserts";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryType;
  price: number;
  description: string;
  imageUrl: string;
  isVegetarian: boolean;
  isPopular?: boolean;
}

export interface CafeInfo {
  name: string;
  tagline: string;
  location: {
    area: string;
    city: string;
    landmark: string;
  };
  hours: {
    weekdays: string;
    weekends: string;
    dailyShort: string;
  };
  highlights: string[];
}
