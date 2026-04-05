interface FilterChipProps {
  label: string;
  icon?: string;
  active?: boolean;
  onClick?: () => void;
}

const FilterChip = ({ label, icon, active, onClick }: FilterChipProps) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all tap-highlight-none ${
      active
        ? "bg-primary text-primary-foreground shadow-md"
        : "bg-card text-foreground border border-border hover:border-primary/30"
    }`}
    aria-pressed={active}
  >
    {icon && <span className="text-base">{icon}</span>}
    {label}
  </button>
);

export default FilterChip;
