import { Search, Bell, MapPin, ChevronDown, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import FilterChip from "@/components/quickbite/FilterChip";
import RestaurantCard from "@/components/quickbite/RestaurantCard";
import BottomNav from "@/components/quickbite/BottomNav";
import { cuisineCategories, restaurants } from "@/data/mockData";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";

const moodOptions = [
  { emoji: "😊", label: "Happy", suggestion: "Try something sweet!" },
  { emoji: "🥱", label: "Lazy", suggestion: "Quick bites under 20 min" },
  { emoji: "💪", label: "Healthy", suggestion: "Salads & bowls" },
  { emoji: "🎉", label: "Celebrating", suggestion: "Premium picks" },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const { cartCount } = useAppContext();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header — F-pattern: key info top-left */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg">
        <div className="max-w-md mx-auto px-4 pt-4 pb-3">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-1.5 tap-highlight-none" aria-label="Change delivery address">
              <MapPin className="w-5 h-5 text-primary" />
              <div className="text-left">
                <div className="flex items-center gap-1">
                  <span className="font-display font-bold text-sm text-foreground">Home</span>
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate max-w-[200px]">
                  123 Main Street, Koramangala
                </p>
              </div>
            </button>
            <button
              className="relative w-10 h-10 rounded-full bg-card flex items-center justify-center border border-border tap-highlight-none"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-foreground" />
              <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                <span className="text-[9px] font-bold text-primary-foreground">2</span>
              </div>
            </button>
          </div>

          {/* Search */}
          <button
            onClick={() => navigate("/restaurants")}
            className="w-full flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 mt-3 tap-highlight-none"
            aria-label="Search for restaurants or dishes"
          >
            <Search className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Search restaurants or dishes...</span>
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4">
        {/* Single promo banner — max 1, anti-clutter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-5 mt-2 relative overflow-hidden"
          style={{ background: "var(--gradient-primary)" }}
        >
          <p className="text-primary-foreground/80 text-xs font-medium">LIMITED OFFER</p>
          <h2 className="text-primary-foreground font-display font-extrabold text-xl mt-1">
            50% OFF your first order
          </h2>
          <p className="text-primary-foreground/80 text-xs mt-1">Use code QUICKFIRST • Auto-applied at checkout</p>
        </motion.div>

        {/* Unique Feature #1: Mood Menu */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="font-display font-bold text-base text-foreground">How are you feeling?</h2>
            <span className="text-[10px] font-semibold text-primary bg-accent px-2 py-0.5 rounded-full">NEW</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {moodOptions.map((mood) => (
              <button
                key={mood.label}
                onClick={() => navigate("/restaurants")}
                className="flex flex-col items-center gap-1 min-w-[72px] py-3 px-2 bg-card rounded-2xl border border-border tap-highlight-none hover:border-primary/30 transition-colors"
              >
                <span className="text-2xl">{mood.emoji}</span>
                <span className="text-[11px] font-medium text-foreground">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cuisine categories — scrollable chips */}
        <div className="mt-6">
          <h2 className="font-display font-bold text-base text-foreground mb-3">What's on your mind?</h2>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {cuisineCategories.map((cat) => (
              <FilterChip
                key={cat.id}
                label={cat.name}
                icon={cat.icon}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              />
            ))}
          </div>
        </div>

        {/* Trending — Unique Feature #2: Price Lock indicator */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-base text-foreground flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-primary" />
              Popular near you
            </h2>
            <button
              onClick={() => navigate("/restaurants")}
              className="text-xs text-primary font-medium tap-highlight-none"
            >
              See all
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {restaurants.slice(0, 4).map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </div>

        {/* More restaurants */}
        <div className="mt-6 mb-4">
          <h2 className="font-display font-bold text-base text-foreground mb-3">All Restaurants</h2>
          <div className="space-y-3">
            {restaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default HomePage;
