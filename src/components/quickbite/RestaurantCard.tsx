import { Star, Clock, MapPin } from "lucide-react";
import { Restaurant } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/menu/${restaurant.id}`)}
      className="w-full bg-card rounded-2xl shadow-card overflow-hidden tap-highlight-none text-left transition-transform active:scale-[0.98]"
      aria-label={`${restaurant.name}, ${restaurant.cuisine}, rated ${restaurant.rating}`}
    >
      {/* Image placeholder */}
      <div className="h-36 bg-gradient-to-br from-primary/10 to-accent relative">
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-lg">
          <Star className="w-3.5 h-3.5 fill-warning text-warning" />
          <span className="text-xs font-semibold text-foreground">{restaurant.rating}</span>
          <span className="text-xs text-muted-foreground">({restaurant.reviewCount})</span>
        </div>
        {restaurant.isVeg && (
          <div className="absolute top-3 right-3 bg-veg/10 text-veg text-xs font-semibold px-2 py-1 rounded-lg">
            Pure Veg
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-card to-transparent" />
      </div>

      <div className="p-3 pt-1">
        <h3 className="font-display font-bold text-base text-foreground truncate">{restaurant.name}</h3>
        <p className="text-xs text-muted-foreground mt-0.5 truncate">{restaurant.cuisine}</p>

        <div className="flex items-center gap-3 mt-2.5">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5" />
            <span>{restaurant.distance}</span>
          </div>
        </div>

        {/* Upfront pricing — fixes hidden fees */}
        <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-border">
          <span className="text-xs font-medium text-foreground">{restaurant.priceRange}</span>
          <span className="text-xs text-muted-foreground">
            Delivery ₹{restaurant.deliveryFee}
          </span>
        </div>
      </div>
    </button>
  );
};

export default RestaurantCard;
