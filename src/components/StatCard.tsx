import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { StatMetric } from "../types";

type StatCardProps = StatMetric;

export function StatCard({ label, value, change, trend, detail, icon: Icon }: StatCardProps) {
  const isUp = trend === "up";

  return (
    <article className="surface-card surface-card-hover metric-glow group relative overflow-hidden p-5">
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-200/30 blur-2xl transition group-hover:bg-green-200/40" />
      <div className="flex items-center justify-between gap-3">
        <div className="icon-tile bg-gradient-to-br from-slate-100 to-blue-50 text-slate-700">
          <Icon className="h-5 w-5" />
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-2xl px-2.5 py-1 text-xs font-semibold ${
            isUp ? "bg-green-50 text-secondary" : "bg-blue-50 text-primary"
          }`}
        >
          {isUp ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {change}
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 animate-count-pop text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{detail}</p>
    </article>
  );
}
