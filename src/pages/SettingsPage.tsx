import { ArrowLeft, Sun, Eye, Type, Smartphone, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";

const SettingsPage = () => {
  const navigate = useNavigate();
  const { fontSize, setFontSize, highContrast, setHighContrast, simpleMode, setSimpleMode } = useAppContext();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center tap-highlight-none" aria-label="Go back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="font-display font-bold text-lg text-foreground">Settings</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 mt-4 space-y-4">
        {/* Accessibility section */}
        <div className="bg-card rounded-2xl p-4 shadow-card">
          <h2 className="font-display font-bold text-sm text-foreground mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-primary" />
            Accessibility
          </h2>

          {/* Font size */}
          <div className="py-3 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Text Size</span>
              </div>
            </div>
            <div className="flex gap-2">
              {(["normal", "large", "xl"] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setFontSize(size)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium tap-highlight-none transition-colors ${
                    fontSize === size
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                  style={{ fontSize: size === "normal" ? 14 : size === "large" ? 16 : 18 }}
                >
                  {size === "normal" ? "A" : size === "large" ? "A+" : "A++"}
                </button>
              ))}
            </div>
          </div>

          {/* High contrast */}
          <div className="flex items-center justify-between py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">High Contrast</p>
                <p className="text-xs text-muted-foreground">Improves readability</p>
              </div>
            </div>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`w-12 h-7 rounded-full transition-colors ${
                highContrast ? "bg-primary" : "bg-muted"
              } relative`}
              role="switch"
              aria-checked={highContrast}
              aria-label="Toggle high contrast"
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-card shadow transition-transform ${
                  highContrast ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Simple mode */}
          <div className="flex items-center justify-between py-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Simple Mode</p>
                <p className="text-xs text-muted-foreground">Larger buttons, fewer options</p>
              </div>
            </div>
            <button
              onClick={() => setSimpleMode(!simpleMode)}
              className={`w-12 h-7 rounded-full transition-colors ${
                simpleMode ? "bg-primary" : "bg-muted"
              } relative`}
              role="switch"
              aria-checked={simpleMode}
              aria-label="Toggle simple mode"
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-card shadow transition-transform ${
                  simpleMode ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Account section */}
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          <h2 className="font-display font-bold text-sm text-foreground px-4 pt-4 pb-2">Account</h2>
          {[
            { label: "My Orders", desc: "View past orders" },
            { label: "Saved Addresses", desc: "Manage delivery addresses" },
            { label: "Payment Methods", desc: "Cards, UPI & wallets" },
            { label: "Help & Support", desc: "FAQs and contact us" },
          ].map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center justify-between px-4 py-3.5 border-b border-border last:border-0 tap-highlight-none hover:bg-accent/50 transition-colors"
            >
              <div className="text-left">
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        {/* App info */}
        <div className="text-center py-4">
          <p className="text-sm font-display font-bold text-foreground">
            Quick<span className="text-primary">Bite</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
