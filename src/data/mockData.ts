export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  priceRange: string;
  image: string;
  isVeg?: boolean;
  distance: string;
  promoted?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
  isBestseller?: boolean;
  customizations?: CustomizationGroup[];
}

export interface CustomizationGroup {
  name: string;
  required: boolean;
  maxSelect: number;
  options: { name: string; price: number }[];
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  customizations: string[];
  totalPrice: number;
}

export const cuisineCategories = [
  { id: "all", name: "All", icon: "🍽️" },
  { id: "biryani", name: "Biryani", icon: "🍚" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "burger", name: "Burgers", icon: "🍔" },
  { id: "chinese", name: "Chinese", icon: "🥡" },
  { id: "dessert", name: "Desserts", icon: "🍰" },
  { id: "healthy", name: "Healthy", icon: "🥗" },
  { id: "south", name: "South Indian", icon: "🫓" },
  { id: "thali", name: "Thali", icon: "🍱" },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Spice Garden",
    cuisine: "North Indian • Biryani",
    rating: 4.5,
    reviewCount: 2340,
    deliveryTime: "25-30 min",
    deliveryFee: 25,
    priceRange: "₹200-400",
    image: "",
    distance: "1.2 km",
  },
  {
    id: "2",
    name: "Pizza Paradise",
    cuisine: "Italian • Pizza",
    rating: 4.3,
    reviewCount: 1820,
    deliveryTime: "30-35 min",
    deliveryFee: 30,
    priceRange: "₹250-500",
    image: "",
    distance: "2.1 km",
  },
  {
    id: "3",
    name: "Green Bowl",
    cuisine: "Healthy • Salads",
    rating: 4.7,
    reviewCount: 980,
    deliveryTime: "20-25 min",
    deliveryFee: 15,
    priceRange: "₹150-350",
    image: "",
    isVeg: true,
    distance: "0.8 km",
  },
  {
    id: "4",
    name: "Dragon Wok",
    cuisine: "Chinese • Thai",
    rating: 4.1,
    reviewCount: 3100,
    deliveryTime: "35-40 min",
    deliveryFee: 35,
    priceRange: "₹200-450",
    image: "",
    distance: "3.0 km",
  },
  {
    id: "5",
    name: "Burger Barn",
    cuisine: "American • Burgers",
    rating: 4.4,
    reviewCount: 1540,
    deliveryTime: "20-25 min",
    deliveryFee: 20,
    priceRange: "₹150-350",
    image: "",
    distance: "1.5 km",
  },
  {
    id: "6",
    name: "Dosa Republic",
    cuisine: "South Indian • Dosa",
    rating: 4.6,
    reviewCount: 2780,
    deliveryTime: "15-20 min",
    deliveryFee: 10,
    priceRange: "₹100-250",
    image: "",
    isVeg: true,
    distance: "0.5 km",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "m1",
    name: "Hyderabadi Dum Biryani",
    description: "Fragrant basmati rice layered with tender marinated chicken, slow-cooked in sealed pot",
    price: 299,
    image: "",
    isVeg: false,
    isBestseller: true,
    customizations: [
      {
        name: "Portion Size",
        required: true,
        maxSelect: 1,
        options: [
          { name: "Regular", price: 0 },
          { name: "Large", price: 80 },
        ],
      },
      {
        name: "Add-ons",
        required: false,
        maxSelect: 3,
        options: [
          { name: "Extra Raita", price: 30 },
          { name: "Boiled Egg", price: 20 },
          { name: "Salan", price: 40 },
        ],
      },
    ],
  },
  {
    id: "m2",
    name: "Paneer Butter Masala",
    description: "Rich and creamy tomato-based curry with soft paneer cubes",
    price: 249,
    image: "",
    isVeg: true,
    isBestseller: true,
  },
  {
    id: "m3",
    name: "Chicken Tikka",
    description: "Charcoal-grilled marinated chicken pieces with mint chutney",
    price: 219,
    image: "",
    isVeg: false,
  },
  {
    id: "m4",
    name: "Dal Makhani",
    description: "Slow-cooked black lentils in butter and cream",
    price: 199,
    image: "",
    isVeg: true,
  },
  {
    id: "m5",
    name: "Garlic Naan",
    description: "Soft tandoor-baked bread with fresh garlic and butter",
    price: 59,
    image: "",
    isVeg: true,
  },
  {
    id: "m6",
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in rose-flavored sugar syrup",
    price: 99,
    image: "",
    isVeg: true,
  },
];
