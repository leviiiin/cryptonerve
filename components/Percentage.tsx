import { cn } from "@/utils/utils";
import { TrendingDown, TrendingUp } from "lucide-react";

interface PercentageProps {
  percentage: number | null | undefined
}

const Percentage = ({ percentage }: PercentageProps) => {

  if (percentage === null || percentage === undefined || isNaN(percentage)) {
    return '0.0%';
  }

  const formatted = percentage.toFixed(1);
  const isPositive = percentage > 0;
  
  return <div className={cn('price-change', isPositive ? 'text-green-500' : 'text-red-500')}>
    <p className="flex items-center gap-0.5">
      {isPositive && '+'}
      {formatted + '%'}
      {isPositive ? (
        <TrendingUp width={16} height={16} />
      ) : (
        <TrendingDown width={16} height={16} />
      )}
    </p>
  </div>;
};

export default Percentage;
