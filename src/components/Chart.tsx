import type { ChartPoint } from "../types";

type ChartProps = {
  data: ChartPoint[];
  variant?: "bars" | "progress";
};

export function Chart({ data, variant = "bars" }: ChartProps) {
  if (variant === "progress") {
    return (
      <div className="space-y-5">
        {data.map((point) => (
          <div key={point.label}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-slate-300">{point.label}</span>
              <span className="font-semibold">{point.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-700">
              <div className="motion-lane h-2 rounded-full bg-gradient-to-r from-green-400 to-blue-400" style={{ width: `${point.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-56 items-end gap-3 rounded-2xl border border-white/70 bg-white/45 p-4 backdrop-blur">
      {data.map((point) => (
        <div key={point.label} className="flex h-full flex-1 flex-col justify-end gap-2">
          <div className="motion-lane rounded-t-2xl bg-gradient-to-t from-primary to-secondary shadow-sm transition-all duration-500 hover:opacity-90" style={{ height: `${point.value}%` }} />
          <span className="text-center text-xs font-medium text-slate-500">{point.label}</span>
        </div>
      ))}
    </div>
  );
}
