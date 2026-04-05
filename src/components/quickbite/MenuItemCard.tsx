import { Plus, Minus } from "lucide-react";
import VegIndicator from "./VegIndicator";
import { MenuItem } from "@/data/mockData";
import { useState } from "react";

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  onRemove: (item: MenuItem) => void;
  quantity: number;
}

const MenuItemCard = ({ item, onAdd, onRemove, quantity }: MenuItemCardProps) => {
  const [showCustom, setShowCustom] = useState(false);

  return (
    <div className="flex gap-3 py-4 border-b border-border last:border-0">
      {/* Left: info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <VegIndicator isVeg={item.isVeg} />
          {item.isBestseller && (
            <span className="text-[10px] font-bold text-primary bg-accent px-1.5 py-0.5 rounded">
              ★ BESTSELLER
            </span>
          )}
        </div>
        <h4 className="font-display font-semibold text-sm text-foreground mt-1.5">{item.name}</h4>
        <p className="text-sm font-semibold text-foreground mt-0.5">₹{item.price}</p>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
        {item.customizations && item.customizations.length > 0 && (
          <button
            onClick={() => setShowCustom(!showCustom)}
            className="text-xs text-primary font-medium mt-1.5 tap-highlight-none"
          >
            {showCustom ? "Hide options" : "Customise →"}
          </button>
        )}

        {/* Progressive disclosure for customization */}
        {showCustom && item.customizations && (
          <div className="mt-2 space-y-2 bg-accent/50 rounded-lg p-2.5">
            {item.customizations.map((group) => (
              <div key={group.name}>
                <p className="text-xs font-semibold text-foreground">
                  {group.name} {group.required && <span className="text-destructive">*</span>}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {group.options.map((opt) => (
                    <button
                      key={opt.name}
                      className="text-xs px-2.5 py-1.5 rounded-full border border-border bg-card text-foreground hover:border-primary/50 transition-colors"
                    >
                      {opt.name} {opt.price > 0 && `+₹${opt.price}`}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right: image + add */}
      <div className="flex flex-col items-center gap-1.5 shrink-0">
        <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary/5 to-accent overflow-hidden" />
        {quantity === 0 ? (
          <button
            onClick={() => onAdd(item)}
            className="w-24 py-1.5 bg-card border-2 border-primary text-primary text-sm font-bold rounded-lg tap-highlight-none active:bg-accent transition-colors"
          >
            ADD
          </button>
        ) : (
          <div className="flex items-center gap-0 w-24 bg-primary rounded-lg overflow-hidden">
            <button
              onClick={() => onRemove(item)}
              className="flex-1 flex items-center justify-center py-1.5 text-primary-foreground tap-highlight-none"
              aria-label="Remove one"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-primary-foreground w-6 text-center">{quantity}</span>
            <button
              onClick={() => onAdd(item)}
              className="flex-1 flex items-center justify-center py-1.5 text-primary-foreground tap-highlight-none"
              aria-label="Add one"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItemCard;
