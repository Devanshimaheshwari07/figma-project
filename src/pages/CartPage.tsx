import { ArrowLeft, Minus, Plus, Trash2, Tag, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import VegIndicator from "@/components/quickbite/VegIndicator";
import PriceRow from "@/components/quickbite/PriceRow";
import { motion } from "framer-motion";
import { useState } from "react";

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, addToCart, removeFromCart, cartTotal } = useAppContext();
  const [couponOpen, setCouponOpen] = useState(false);

  const deliveryFee = 25;
  const platformFee = 5;
  const taxes = Math.round(cartTotal * 0.05);
  const discount = cartTotal > 0 ? 50 : 0; // Auto-applied best coupon
  const total = cartTotal + deliveryFee + platformFee + taxes - discount;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <span className="text-6xl mb-4">🛒</span>
        <h2 className="font-display font-bold text-xl text-foreground">Your cart is empty</h2>
        <p className="text-sm text-muted-foreground mt-2">Add items from a restaurant to get started</p>
        <button
          onClick={() => navigate("/home")}
          className="mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-display font-bold tap-highlight-none"
        >
          Browse Restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center tap-highlight-none" aria-label="Go back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-display font-bold text-lg text-foreground">Your Cart</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-4">
        {/* Cart items */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          {cart.map((item) => (
            <div key={item.menuItem.id} className="flex items-center gap-3 py-3 border-b border-border last:border-0">
              <VegIndicator isVeg={item.menuItem.isVeg} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{item.menuItem.name}</p>
                <p className="text-sm text-foreground mt-0.5">₹{item.totalPrice}</p>
              </div>
              <div className="flex items-center gap-0 bg-primary rounded-lg overflow-hidden shrink-0">
                <button
                  onClick={() => removeFromCart(item.menuItem)}
                  className="px-2 py-1.5 text-primary-foreground tap-highlight-none"
                  aria-label="Remove one"
                >
                  {item.quantity === 1 ? <Trash2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                </button>
                <span className="text-xs font-bold text-primary-foreground w-5 text-center">{item.quantity}</span>
                <button
                  onClick={() => addToCart(item.menuItem)}
                  className="px-2 py-1.5 text-primary-foreground tap-highlight-none"
                  aria-label="Add one"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Auto-applied coupon — fixes coupon friction */}
        <div className="mt-4 bg-card rounded-2xl shadow-card overflow-hidden">
          <button
            onClick={() => setCouponOpen(!couponOpen)}
            className="w-full flex items-center gap-3 p-4 tap-highlight-none"
          >
            <Tag className="w-5 h-5 text-success" />
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-success">QUICKFIRST applied — ₹50 off!</p>
              <p className="text-xs text-muted-foreground">Best coupon auto-applied</p>
            </div>
            <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${couponOpen ? "rotate-90" : ""}`} />
          </button>
          {couponOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              className="border-t border-border overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {["QUICKFIRST", "SAVE20", "FREEDEL"].map((code) => (
                  <div
                    key={code}
                    className={`flex items-center justify-between p-3 rounded-xl border ${
                      code === "QUICKFIRST" ? "border-success bg-success/5" : "border-border"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">{code}</p>
                      <p className="text-xs text-muted-foreground">
                        {code === "QUICKFIRST" ? "₹50 off on first order" :
                         code === "SAVE20" ? "20% off up to ₹100" : "Free delivery"}
                      </p>
                    </div>
                    {code === "QUICKFIRST" && (
                      <span className="text-xs font-semibold text-success">Applied ✓</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Full price breakdown — immediate, not hidden */}
        <div className="mt-4 bg-card rounded-2xl p-4 shadow-card">
          <h3 className="font-display font-bold text-sm text-foreground mb-2">Bill Details</h3>
          <PriceRow label="Item Total" amount={cartTotal} />
          <PriceRow label="Delivery Fee" amount={deliveryFee} />
          <PriceRow label="Platform Fee" amount={platformFee} />
          <PriceRow label="GST & Taxes" amount={taxes} />
          <PriceRow label="Coupon Discount" amount={-discount} />
          <div className="border-t border-border mt-2 pt-2">
            <PriceRow label="Total" amount={total} bold />
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-bottom z-50">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate("/checkout")}
            className="w-full py-4 rounded-2xl font-display font-bold text-lg text-primary-foreground tap-highlight-none active:opacity-90"
            style={{ background: "var(--gradient-primary)" }}
          >
            Proceed to Checkout • ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
