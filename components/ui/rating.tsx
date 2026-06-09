import { Star } from "lucide-react";

export function Rating({ value }: { value: number | null }) {
  return (
    <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
      <Star size={16} fill="currentColor" />
      {value ? value.toFixed(1) : "N/A"}
    </span>
  );
}
