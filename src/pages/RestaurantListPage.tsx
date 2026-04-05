import { ArrowLeft, Search, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import RestaurantCard from "@/components/quickbite/RestaurantCard";
import FilterChip from "@/components/quickbite/FilterChip";
import BottomNav from "@/components/quickbite/BottomNav";
import { restaurants } from "@/data/mockData";

const filters = [
  { id: "all", label: "All" },
  { id: "rating", label: "Rating 4.0+" },
  { id: "fast", label: "Under 30 min" },
  { id: "veg", label: "Pure Veg" },
  { id: "free", label: "Free Delivery" },
];

const RestaurantListPage = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = restaurants.filter((r) => {
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !r.cuisine.toLowerCase().includes(search.toLowerCase())) return false;
    if (activeFilter === "rating") return r.rating >= 4.0;
    if (activeFilter === "fast") return parseInt(r.deliveryTime) <= 30;
    if (activeFilter === "veg") return r.isVeg;
    if (activeFilter === "free") return r.deliveryFee === 0;
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center tap-highlight-none" aria-label="Go back">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex-1 flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2.5">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search restaurants or dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
                aria-label="Search"
              />
            </div>
            <button className="w-10 h-10 flex items-center justify-center bg-card border border-border rounded-xl tap-highlight-none" aria-label="Filters">
              <SlidersHorizontal className="w-4 h-4 text-foreground" />
            </button>
          </div>

          {/* Smart filters — visible without extra taps */}
          <div className="flex gap-2 overflow-x-auto mt-3 pb-1 no-scrollbar">
            {filters.map((f) => (
              <FilterChip
                key={f.id}
                label={f.label}
                active={activeFilter === f.id}
                onClick={() => setActiveFilter(f.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-4">
        <p className="text-xs text-muted-foreground mb-3">{filtered.length} restaurants found</p>
        <div className="space-y-3">
          {filtered.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🍽️</p>
            <p className="text-muted-foreground text-sm">No restaurants found. Try a different search.</p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default RestaurantListPage;
