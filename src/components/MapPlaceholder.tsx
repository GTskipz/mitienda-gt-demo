import { Flame, MapPinned, Store } from "lucide-react";
import type { StoreMapPoint } from "../types";

type MapPlaceholderProps = {
  stores: StoreMapPoint[];
};

const heatStyles = {
  Alto: {
    marker: "bg-green-500 ring-green-300/60",
    badge: "bg-green-50 text-secondary",
    glow: "bg-green-500/30"
  },
  Medio: {
    marker: "bg-blue-400 ring-blue-300/60",
    badge: "bg-blue-50 text-primary",
    glow: "bg-blue-400/25"
  },
  Bajo: {
    marker: "bg-red-400 ring-red-300/60",
    badge: "bg-red-50 text-red-700",
    glow: "bg-red-400/25"
  }
} satisfies Record<StoreMapPoint["salesLevel"], { marker: string; badge: string; glow: string }>;

export function MapPlaceholder({ stores }: MapPlaceholderProps) {
  return (
    <div className="surface-card overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <MapPinned className="h-4 w-4" />
            Mapa simulado
          </div>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">Tiendas por zona</h3>
        </div>
        <div className="hidden items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600 sm:flex">
          <Flame className="h-4 w-4 text-secondary" />
          Heatmap comercial
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1fr_260px]">
        <div className="relative min-h-[360px] overflow-hidden bg-urban">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.09)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.09)_1px,transparent_1px)] bg-[size:42px_42px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_34%_42%,rgba(59,130,246,.35),transparent_24%),radial-gradient(circle_at_68%_66%,rgba(16,185,129,.34),transparent_26%),radial-gradient(circle_at_58%_22%,rgba(248,113,113,.22),transparent_20%)]" />
          <div className="absolute left-[16%] top-[18%] h-[62%] w-[68%] rounded-[42%] border border-white/10 bg-card/[0.03] rotate-[-8deg]" />
          <div className="absolute left-[28%] top-[32%] h-[36%] w-[48%] rounded-[45%] border border-white/10 bg-card/[0.04] rotate-[12deg]" />

          {stores.map((store) => {
            const style = heatStyles[store.salesLevel];

            return (
              <div
                key={store.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${store.x}%`, top: `${store.y}%` }}
              >
                <div className={`absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl ${style.glow}`} />
                <div className={`relative grid h-5 w-5 place-items-center rounded-full ring-8 ${style.marker}`}>
                  <span className="h-2 w-2 rounded-full bg-card" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-3 border-t border-slate-200 bg-gradient-to-b from-app-bg to-white p-4 lg:border-l lg:border-t-0">
          {stores.map((store) => {
            const style = heatStyles[store.salesLevel];

            return (
              <article key={store.id} className="rounded-2xl border border-slate-200 bg-card p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-slate-100 text-slate-700">
                    <Store className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-900">{store.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{store.zone}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className={`rounded-2xl px-2.5 py-1 text-xs font-semibold ${style.badge}`}>
                    Movimiento {store.salesLevel.toLowerCase()}
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{store.salesAmount}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
