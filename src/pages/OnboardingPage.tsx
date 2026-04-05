import { MapPin, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const OnboardingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mb-8"
      >
        {/* Logo */}
        <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center mx-auto mb-6 shadow-elevated">
          <span className="text-4xl">🍽️</span>
        </div>
        <h1 className="text-3xl font-display font-extrabold text-foreground">
          Quick<span className="text-primary">Bite</span>
        </h1>
        <p className="text-muted-foreground mt-2 text-base max-w-xs mx-auto">
          Delicious food delivered to your door — fast, fair, and transparent.
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="w-full max-w-sm space-y-4"
      >
        {/* Location permission — large tap target, icon-led */}
        <button
          onClick={() => navigate("/home")}
          className="w-full flex items-center gap-4 bg-card rounded-2xl p-5 shadow-card tap-highlight-none active:scale-[0.98] transition-transform border border-border"
          aria-label="Enable location to find restaurants near you"
        >
          <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center shrink-0">
            <MapPin className="w-7 h-7 text-primary" />
          </div>
          <div className="text-left flex-1">
            <p className="font-display font-bold text-foreground text-base">Enable Location</p>
            <p className="text-sm text-muted-foreground mt-0.5">Find restaurants near you</p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
        </button>

        <button
          onClick={() => navigate("/home")}
          className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-display font-bold text-lg tap-highlight-none active:opacity-90 transition-opacity shadow-elevated"
        >
          Get Started
        </button>

        <button
          onClick={() => navigate("/home")}
          className="text-sm text-muted-foreground underline tap-highlight-none"
        >
          Enter address manually
        </button>
      </motion.div>

      {/* Trust indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-6 mt-10 text-xs text-muted-foreground"
      >
        <span>🔒 Secure</span>
        <span>⚡ Fast delivery</span>
        <span>💰 No hidden fees</span>
      </motion.div>
    </div>
  );
};

export default OnboardingPage;
