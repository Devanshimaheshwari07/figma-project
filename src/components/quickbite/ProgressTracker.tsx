import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface Step {
  label: string;
  icon: string;
  time?: string;
}

interface ProgressTrackerProps {
  steps: Step[];
  currentStep: number;
}

const ProgressTracker = ({ steps, currentStep }: ProgressTrackerProps) => (
  <div className="flex flex-col gap-0">
    {steps.map((step, i) => {
      const isComplete = i < currentStep;
      const isCurrent = i === currentStep;

      return (
        <div key={step.label} className="flex items-start gap-4">
          {/* Line + dot */}
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${
                isComplete
                  ? "bg-success text-success-foreground"
                  : isCurrent
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {isComplete ? <Check className="w-5 h-5" /> : step.icon}
            </motion.div>
            {i < steps.length - 1 && (
              <div
                className={`w-0.5 h-10 ${
                  isComplete ? "bg-success" : "bg-border"
                }`}
              />
            )}
          </div>

          {/* Label */}
          <div className="pt-2">
            <p
              className={`text-sm font-semibold ${
                isComplete || isCurrent ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {step.label}
            </p>
            {step.time && (
              <p className="text-xs text-muted-foreground mt-0.5">{step.time}</p>
            )}
          </div>
        </div>
      );
    })}
  </div>
);

export default ProgressTracker;
