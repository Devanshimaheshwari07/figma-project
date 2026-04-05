import { ArrowLeft, Phone, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProgressTracker from "@/components/quickbite/ProgressTracker";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const steps = [
  { label: "Order Confirmed", icon: "✅", time: "12:30 PM" },
  { label: "Preparing your food", icon: "👨‍🍳", time: "12:32 PM" },
  { label: "Picked up by rider", icon: "🏍️" },
  { label: "Arriving at your door", icon: "📍" },
];

const OrderTrackingPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // Simulate progress
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate("/home")} className="w-10 h-10 flex items-center justify-center tap-highlight-none" aria-label="Go home">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-display font-bold text-lg text-foreground">Order Tracking</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-4">
        {/* ETA card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card rounded-2xl p-5 shadow-card text-center"
        >
          <p className="text-sm text-muted-foreground">Estimated delivery</p>
          <p className="text-3xl font-display font-extrabold text-foreground mt-1">12:55 PM</p>
          <p className="text-sm text-muted-foreground mt-1">In about 25 minutes</p>

          {/* Animated pulse */}
          <div className="relative mx-auto mt-4 w-16 h-16">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse-ring" />
            <div className="absolute inset-2 bg-primary/30 rounded-full animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
            <div className="absolute inset-4 bg-primary rounded-full flex items-center justify-center">
              <span className="text-lg">🏍️</span>
            </div>
          </div>
        </motion.div>

        {/* Map placeholder */}
        <div className="mt-4 h-44 bg-card rounded-2xl shadow-card overflow-hidden relative">
          <div className="w-full h-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
            <p className="text-sm text-muted-foreground">Live map tracking</p>
          </div>
        </div>

        {/* Progress tracker */}
        <div className="mt-6 bg-card rounded-2xl p-5 shadow-card">
          <h3 className="font-display font-bold text-sm text-foreground mb-4">Order Status</h3>
          <ProgressTracker steps={steps} currentStep={currentStep} />
        </div>

        {/* Rider contact */}
        <div className="mt-4 bg-card rounded-2xl p-4 shadow-card flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-xl">
            🧑
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">Rahul S.</p>
            <p className="text-xs text-muted-foreground">Your delivery partner</p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center tap-highlight-none" aria-label="Call rider">
              <Phone className="w-4 h-4 text-primary" />
            </button>
            <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center tap-highlight-none" aria-label="Message rider">
              <MessageSquare className="w-4 h-4 text-primary" />
            </button>
          </div>
        </div>

        {/* Order details mini */}
        <div className="mt-4 bg-card rounded-2xl p-4 shadow-card">
          <h3 className="font-display font-bold text-sm text-foreground mb-2">Order #QB2847</h3>
          <p className="text-xs text-muted-foreground">Spice Garden • 3 items • ₹547</p>
        </div>

        <button
          onClick={() => navigate("/home")}
          className="w-full mt-6 py-3 border-2 border-border text-foreground rounded-2xl font-display font-bold text-sm tap-highlight-none"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
