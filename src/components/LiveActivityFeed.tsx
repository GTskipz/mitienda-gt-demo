import { AlertTriangle, ArrowUpRight, MapPinned, PackageCheck, Radar, ReceiptText, Route } from "lucide-react";
import { liveActivityEvents } from "../data/liveActivity";
import type { LiveActivityEvent } from "../types";

const eventMeta = {
  sales: { icon: ReceiptText, tone: "bg-blue-50 text-primary", pulse: "bg-primary" },
  stock: { icon: AlertTriangle, tone: "bg-amber-50 text-amber-700", pulse: "bg-opportunity" },
  opportunity: { icon: MapPinned, tone: "bg-amber-50 text-amber-700", pulse: "bg-opportunity" },
  growth: { icon: ArrowUpRight, tone: "bg-green-50 text-secondary", pulse: "bg-secondary" },
  route: { icon: Route, tone: "bg-blue-50 text-primary", pulse: "bg-primary" },
  rotation: { icon: PackageCheck, tone: "bg-green-50 text-secondary", pulse: "bg-secondary" }
} satisfies Record<LiveActivityEvent["type"], { icon: typeof ReceiptText; tone: string; pulse: string }>;

type LiveActivityFeedProps = {
  compact?: boolean;
};

export function LiveActivityFeed({ compact = false }: LiveActivityFeedProps) {
  const events = compact ? liveActivityEvents.slice(0, 4) : liveActivityEvents;

  return (
    <section className="surface-card overflow-hidden p-0 animate-soft-in">
      <div className="flex items-center justify-between gap-4 border-b border-white/70 px-5 py-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Radar className="h-4 w-4" />
            Movimiento Comercial en Vivo
          </div>
          <p className="mt-1 text-sm text-slate-500">Feed de inteligencia comercial, stock, rutas y oportunidades.</p>
        </div>
        <span className="hidden items-center gap-2 rounded-2xl bg-green-50 px-3 py-1 text-xs font-semibold text-secondary sm:inline-flex">
          <span className="live-dot" />
          Actualizando
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {events.map((event, index) => {
          const meta = eventMeta[event.type];
          const Icon = meta.icon;

          return (
            <article
              key={event.id}
              className="group relative flex gap-4 px-5 py-4 transition-all duration-300 hover:bg-white/70"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="relative shrink-0">
                <div className={`icon-tile h-10 w-10 ${meta.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ${meta.pulse}`}>
                  <span className={`absolute inset-0 rounded-full ${meta.pulse} animate-ping opacity-60`} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold leading-5 text-slate-950">{event.title}</p>
                  <span className="shrink-0 text-xs font-semibold text-slate-400">{event.timestamp}</span>
                </div>
                <p className="mt-1 text-sm leading-5 text-slate-600">{event.detail}</p>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
                  <div className="motion-lane h-full w-2/3 rounded-full bg-gradient-to-r from-primary via-secondary to-opportunity" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
