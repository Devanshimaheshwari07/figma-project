import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import BottomNav from "@/components/quickbite/BottomNav";

const moods = [
  { emoji: "😊", label: "Happy & Social", desc: "Shareable platters, party packs", bg: "from-yellow-100 to-orange-100" },
  { emoji: "🥱", label: "Lazy Day", desc: "Quick bites under 20 min", bg: "from-blue-50 to-indigo-100" },
  { emoji: "💪", label: "Feeling Healthy", desc: "Salads, bowls & smoothies", bg: "from-green-50 to-emerald-100" },
  { emoji: "🎉", label: "Celebrating!", desc: "Premium picks & desserts", bg: "from-pink-50 to-rose-100" },
  { emoji: "😤", label: "Stress Eating", desc: "Comfort food & carbs", bg: "from-amber-50 to-yellow-100" },
  { emoji: "🌙", label: "Late Night", desc: "Open-now midnight specials", bg: "from-violet-50 to-purple-100" },
];

const MoodMenuPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-md mx-auto px-4 pt-6">
        <h1 className="font-display font-extrabold text-2xl text-foreground">
          Mood <span className="text-primary">Menu</span> ✨
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Tell us how you feel, we'll find the food.</p>

        <div className="grid grid-cols-2 gap-3 mt-6">
          {moods.map((mood, i) => (
            <motion.button
              key={mood.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => navigate("/restaurants")}
              className={`bg-gradient-to-br ${mood.bg} rounded-2xl p-4 text-left tap-highlight-none active:scale-[0.97] transition-transform`}
            >
              <span className="text-3xl">{mood.emoji}</span>
              <p className="font-display font-bold text-sm text-foreground mt-2">{mood.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{mood.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default MoodMenuPage;
