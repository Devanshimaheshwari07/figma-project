import { ArrowLeft, MapPin, CreditCard, Smartphone, Banknote, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import PriceRow from "@/components/quickbite/PriceRow";
import { useState } from "react";

const paymentMethods = [
  { id: "upi", label: "UPI", icon: Smartphone, desc: "Google Pay, PhonePe" },
  { id: "card", label: "Card", icon: CreditCard, desc: "Credit or Debit" },
  { id: "cod", label: "Cash", icon: Banknote, desc: "Pay on delivery" },
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartTotal, clearCart } = useAppContext();
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [isSurge] = useState(true);

  const deliveryFee = 25;
  const surgeFee = isSurge ? 15 : 0;
  const platformFee = 5;
  const taxes = Math.round(cartTotal * 0.05);
  const discount = 50;
  const total = cartTotal + deliveryFee + surgeFee + platformFee + taxes - discount;

  const handlePlaceOrder = () => {
    clearCart();
    navigate("/tracking");
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center tap-highlight-none" aria-label="Go back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-display font-bold text-lg text-foreground">Checkout</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-4 space-y-4">
        {/* Delivery address */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Delivering to Home</p>
              <p className="text-xs text-muted-foreground mt-0.5">123 Main Street, Koramangala, Bangalore</p>
            </div>
            <button className="text-xs text-primary font-medium tap-highlight-none">Change</button>
          </div>
        </div>

        {/* Payment selection */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <h3 className="font-display font-bold text-sm text-foreground mb-3">Payment Method</h3>
          <div className="space-y-2">
            {paymentMethods.map(({ id, label, icon: Icon, desc }) => (
              <button
                key={id}
                onClick={() => setSelectedPayment(id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-colors tap-highlight-none ${
                  selectedPayment === id ? "border-primary bg-accent" : "border-border"
                }`}
              >
                <Icon className={`w-5 h-5 ${selectedPayment === id ? "text-primary" : "text-muted-foreground"}`} />
                <div className="text-left flex-1">
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedPayment === id ? "border-primary" : "border-muted-foreground"
                }`}>
                  {selectedPayment === id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bill with surge info tooltip */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <h3 className="font-display font-bold text-sm text-foreground mb-2">Order Summary</h3>
          <PriceRow label="Item Total" amount={cartTotal} />
          <PriceRow label="Delivery Fee" amount={deliveryFee} />
          {isSurge && (
            <PriceRow
              label="Surge Fee"
              amount={surgeFee}
              isSurge
              surgeInfo="High demand in your area right now. This small fee helps ensure enough delivery partners are available."
            />
          )}
          <PriceRow label="Platform Fee" amount={platformFee} />
          <PriceRow label="Taxes" amount={taxes} />
          <PriceRow label="Coupon Discount" amount={-discount} />
          <div className="border-t border-border mt-2 pt-2">
            <PriceRow label="Total" amount={total} bold />
          </div>
        </div>

        {/* Surge explanation banner */}
        {isSurge && (
          <div className="flex items-start gap-2 bg-warning/10 rounded-xl p-3">
            <Info className="w-4 h-4 text-warning mt-0.5 shrink-0" />
            <p className="text-xs text-foreground">
              A small surge fee of ₹{surgeFee} is added due to high demand. This helps ensure fast delivery by keeping partners available.
            </p>
          </div>
        )}
      </div>

      {/* Sticky Place Order CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-bottom z-50">
        <div className="max-w-md mx-auto">
          <button
            onClick={handlePlaceOrder}
            className="w-full py-4 rounded-2xl font-display font-bold text-lg text-primary-foreground tap-highlight-none active:opacity-90"
            style={{ background: "var(--gradient-primary)" }}
          >
            Place Order • ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
