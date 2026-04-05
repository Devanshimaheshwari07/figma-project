import { Info } from "lucide-react";

interface PriceRowProps {
  label: string;
  amount: number;
  isSurge?: boolean;
  surgeInfo?: string;
  bold?: boolean;
  className?: string;
}

const PriceRow = ({ label, amount, isSurge, surgeInfo, bold, className = "" }: PriceRowProps) => (
  <div className={`flex items-center justify-between py-1.5 ${className}`}>
    <div className="flex items-center gap-1.5">
      <span className={`text-sm ${bold ? "font-bold text-foreground" : "text-muted-foreground"}`}>
        {label}
      </span>
      {isSurge && surgeInfo && (
        <div className="group relative">
          <Info className="w-3.5 h-3.5 text-warning cursor-help" />
          <div className="absolute left-0 bottom-full mb-1 hidden group-hover:block bg-foreground text-background text-xs p-2 rounded-lg w-48 z-10">
            {surgeInfo}
          </div>
        </div>
      )}
    </div>
    <span className={`text-sm ${bold ? "font-bold text-foreground" : "text-foreground"}`}>
      {amount === 0 ? "FREE" : `₹${amount.toFixed(0)}`}
    </span>
  </div>
);

export default PriceRow;
