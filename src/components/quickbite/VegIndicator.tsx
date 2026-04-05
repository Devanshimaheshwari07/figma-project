interface VegIndicatorProps {
  isVeg: boolean;
  size?: "sm" | "md";
}

const VegIndicator = ({ isVeg, size = "sm" }: VegIndicatorProps) => {
  const sizeClasses = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  const dotSize = size === "sm" ? "w-2 h-2" : "w-2.5 h-2.5";

  return (
    <div
      className={`${sizeClasses} border-2 rounded-sm flex items-center justify-center ${
        isVeg ? "border-veg" : "border-nonveg"
      }`}
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
    >
      <div className={`${dotSize} rounded-full ${isVeg ? "bg-veg" : "bg-nonveg"}`} />
    </div>
  );
};

export default VegIndicator;
