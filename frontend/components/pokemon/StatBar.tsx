import type { Stat } from "@/types";

export default function StatBar({ label, value, barColor }: Stat) {
  // Max meaningful stat in mainline Pokemon is ~255; use 180 for a visually proportional bar
  const pct = Math.min(Math.round((value / 180) * 100), 100);

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-slate-500">{label}</span>
        <span className="font-bold text-slate-900 dark:text-white">{value}</span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
