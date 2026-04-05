import { ArrowLeft, Star, Clock, MapPin, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import MenuItemCard from "@/components/quickbite/MenuItemCard";
import BottomNav from "@/components/quickbite/BottomNav";
import { restaurants, menuItems } from "@/data/mockData";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";

const MenuPage = () => {
  const navigate = useNavigate();
  const restaurant = restaurants[0]; // Spice Garden
  const { addToCart, removeFromCart, getItemQuantity, cartTotal, cartCount } = useAppContext();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Restaurant hero */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-primary/15 to-accent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center tap-highlight-none shadow-card"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </button>
      </div>

      <div className="max-w-md mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <h1 className="font-display font-extrabold text-xl text-foreground">{restaurant.name}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{restaurant.cuisine}</p>

          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-warning text-warning" />
              <span className="text-sm font-semibold">{restaurant.rating}</span>
              <span className="text-xs text-muted-foreground">({restaurant.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {restaurant.deliveryTime}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              {restaurant.distance}
            </div>
          </div>

          {/* Upfront delivery fee */}
          <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Delivery fee: ₹{restaurant.deliveryFee}</span>
            <span className="text-muted-foreground">{restaurant.priceRange} for two</span>
          </div>
        </div>

        {/* Unique Feature #2: Price Lock */}
        <div className="mt-4 bg-accent rounded-xl p-3 flex items-center gap-3">
          <span className="text-lg">🔒</span>
          <div>
            <p className="text-xs font-semibold text-foreground">Price Lock Active</p>
            <p className="text-[11px] text-muted-foreground">Delivery fee locked for 10 minutes — no surge surprises!</p>
          </div>
        </div>

        {/* Menu */}
        <div className="mt-6">
          <h2 className="font-display font-bold text-base text-foreground mb-2">Menu</h2>
          <div>
            {menuItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                quantity={getItemQuantity(item.id)}
                onAdd={addToCart}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating cart bar */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-20 left-4 right-4 max-w-md mx-auto z-40"
          >
            <button
              onClick={() => navigate("/cart")}
              className="w-full flex items-center justify-between px-5 py-4 rounded-2xl shadow-elevated tap-highlight-none"
              style={{ background: "var(--gradient-primary)" }}
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary-foreground" />
                <span className="text-sm font-bold text-primary-foreground">{cartCount} items</span>
              </div>
              <span className="text-sm font-bold text-primary-foreground">₹{cartTotal} →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
};

export default MenuPage;
