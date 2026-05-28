import { BrainCircuit, ChartNoAxesCombined, MapPinned, PackageSearch, Route, Sparkles, TrendingUp } from "lucide-react";
import { smartInsights } from "../data/smartInsights";
import type { SmartInsight } from "../types";

const insightMeta = {
  demand: { icon: ChartNoAxesCombined, tone: "bg-blue-50 text-primary", glow: "bg-blue-300/25" },
  opportunity: { icon: MapPinned, tone: "bg-amber-50 text-amber-700", glow: "bg-amber-300/25" },
  stock: { icon: PackageSearch, tone: "bg-red-50 text-red-700", glow: "bg-red-300/20" },
  growth: { icon: TrendingUp, tone: "bg-green-50 text-secondary", glow: "bg-green-300/25" },
  route: { icon: Route, tone: "bg-blue-50 text-primary", glow: "bg-blue-300/25" }
} satisfies Record<SmartInsight["type"], { icon: typeof Sparkles; tone: string; glow: string }>;

type SmartInsightsProps = {
  compact?: boolean;
};

export function SmartInsights({ compact = false }: SmartInsightsProps) {
  const insights = compact ? smartInsights.slice(0, 3) : smartInsights;

  return (
    <section className="surface-card relative overflow-hidden p-6 animate-soft-in">
      <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-green-300/20 blur-3xl" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <BrainCircuit className="h-4 w-4" />
            Insights Comerciales
          </div>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-urban">Recomendaciones automaticas simuladas</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Lecturas de demanda, rotacion y oportunidad comercial listas para accionar.
          </p>
        </div>
        <span className="opportunity-badge inline-flex w-fit items-center gap-2">
          <Sparkles className="h-4 w-4" />
          IA analytics demo
        </span>
      </div>

      <div className="relative mt-6 grid gap-4 lg:grid-cols-3">
        {insights.map((insight, index) => {
          const meta = insightMeta[insight.type];
          const Icon = meta.icon;

          return (
            <article
              key={insight.id}
              className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl ${meta.glow}`} />
              <div className="relative flex items-start gap-3">
                <div className={`icon-tile h-10 w-10 ${meta.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-5 text-urban">{insight.title}</p>
                  <p className="mt-2 text-sm leading-5 text-slate-600">{insight.detail}</p>
                </div>
              </div>
              <div className="relative mt-4 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-400">Confianza simulada</span>
                <span className="rounded-2xl bg-blue-50 px-2.5 py-1 text-xs font-semibold text-primary">
                  {insight.confidence}%
                </span>
              </div>
              <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="motion-lane h-full rounded-full bg-gradient-to-r from-primary via-secondary to-opportunity"
                  style={{ width: `${insight.confidence}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
