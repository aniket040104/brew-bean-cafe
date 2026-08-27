import type { MenuItem, MenuCategoryType } from "../types";

export interface CategoryTab {
  id: MenuCategoryType;
  label: string;
  count: number;
}

export const MENU_CATEGORIES: {
  id: MenuCategoryType;
  label: string;
  description: string;
}[] = [
  {
    id: "coffee",
    label: "Coffee",
    description:
      "Ethically sourced single-origin beans, expertly roasted and pulled to perfection.",
  },
  {
    id: "breakfast",
    label: "Breakfast",
    description:
      "Wholesome morning plates, artisan sourdoughs, and freshly baked viennoiseries.",
  },
  {
    id: "mains",
    label: "Mains",
    description:
      "Artisanal sandwiches, hand-stretched pizzas, and slow-cooked Italian pastas.",
  },
  {
    id: "desserts",
    label: "Desserts",
    description:
      "Decadent baked treats, delicate pastries, and comforting sweet finishes.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: "cappuccino",
    name: "Signature Cappuccino",
    category: "coffee",
    price: 220,
    description:
      "Double shot of single-origin espresso with velvety steamed milk and dense, creamy micro-foam.",
    imageUrl:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "latte",
    name: "Classic Latte",
    category: "coffee",
    price: 240,
    description:
      "Smooth espresso harmoniously blended with silky textured whole milk and delicate latte art.",
    imageUrl:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "coffee",
    price: 260,
    description:
      "Rich espresso infused with melted dark Belgian chocolate, steamed milk, and cocoa dusting.",
    imageUrl:
      "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "coffee",
    price: 250,
    description:
      "18-hour slow-steeped Arabica coffee served over crystal-clear ice. Exceptionally smooth and naturally sweet.",
    imageUrl:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },

  // BREAKFAST
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    category: "breakfast",
    price: 280,
    description:
      "Smashed Hass avocado, pickled shallots, Greek feta crumble, and chili flakes on artisanal sourdough.",
    imageUrl:
      "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "masala-paneer-toast",
    name: "Masala Paneer Toast",
    category: "breakfast",
    price: 240,
    description:
      "Spiced paneer, onions, tomatoes and fresh herbs served on toasted sourdough.",
    imageUrl:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    category: "breakfast",
    price: 180,
    description:
      "Flaky, golden, multi-layered French butter pastry baked fresh in our stone deck oven every morning.",
    imageUrl:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },
  {
    id: "granola-bowl",
    name: "Granola & Yogurt Bowl",
    category: "breakfast",
    price: 260,
    description:
      "Creamy Greek yogurt layered with house-toasted honey nut granola, seasonal berries, chia seeds, and wild forest honey.",
    imageUrl:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },

  // MAINS
  {
    id: "grilled-veg-sandwich",
    name: "Grilled Veg Sandwich",
    category: "mains",
    price: 290,
    description:
      "Herb-roasted bell peppers, grilled zucchini, fresh buffalo mozzarella, and house basil pesto on toasted focaccia.",
    imageUrl:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },
  {
    id: "mushroom-pasta",
    name: "Creamy Mushroom Pasta",
    category: "mains",
    price: 340,
    description:
      "Fettuccine tossed in a rich garlic wild mushroom velouté, white truffle oil, and aged Parmigiano Reggiano.",
    imageUrl:
      "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    category: "mains",
    price: 360,
    description:
      "Hand-stretched sourdough crust, San Marzano tomato reduction, fresh mozzarella, extra virgin olive oil, and sweet basil.",
    imageUrl:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "pesto-penne",
    name: "Pesto Penne",
    category: "mains",
    price: 330,
    description:
      "Al dente penne folded in vibrant Genovese basil pesto, toasted pine nuts, sun-dried cherry tomatoes, and parmesan.",
    imageUrl:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },

  // DESSERTS
  {
    id: "chocolate-brownie",
    name: "Chocolate Brownie",
    category: "desserts",
    price: 190,
    description:
      "Warm, ultra-fudgy 70% dark chocolate brownie topped with flaky Maldon sea salt. Pure indulgence.",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },
  {
    id: "cheesecake",
    name: "New York Cheesecake",
    category: "desserts",
    price: 260,
    description:
      "Silky, dense baked cream cheese filling on a spiced buttery graham cracker crust with berry compote.",
    imageUrl:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "tiramisu",
    name: "Tiramisu",
    category: "desserts",
    price: 280,
    description:
      "Traditional Italian recipe: espresso-soaked Savoiardi biscuits layered with light mascarpone mousse and Dutch cocoa.",
    imageUrl:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
    isPopular: true,
  },
  {
    id: "classic-waffle",
    name: "Classic Waffle",
    category: "desserts",
    price: 240,
    description:
      "Crisp golden Belgian Liege waffle served with pure maple syrup, French whipped butter, and fresh seasonal strawberries.",
    imageUrl:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80",
    isVegetarian: true,
  },
];
