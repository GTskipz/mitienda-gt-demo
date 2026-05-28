import { Activity, CalendarDays, LineChart, PanelLeftClose, Settings, Sparkles, Truck } from "lucide-react";
import { Chart } from "../components/Chart";
import { InventoryAlerts } from "../components/InventoryAlerts";
import { LiveActivityFeed } from "../components/LiveActivityFeed";
import { MapPlaceholder } from "../components/MapPlaceholder";
import { SmartInsights } from "../components/SmartInsights";
import { StatCard } from "../components/StatCard";
import { Table, type TableColumn } from "../components/Table";
import { alerts, metrics, providerReports, salesTrend, storeMapPoints, storePulse, topProducts } from "../data/dashboard";
import type { Product } from "../types";

const productColumns: TableColumn<Product>[] = [
  {
    key: "product",
    header: "Producto",
    render: (product) => <span className="font-medium text-slate-900">{product.name}</span>
  },
  {
    key: "units",
    header: "Vendidos",
    render: (product) => <span className="text-slate-600">{product.units} uds</span>
  },
  {
    key: "revenue",
    header: "Movimiento",
    render: (product) => <span className="text-slate-600">{product.revenue}</span>
  },
  {
    key: "stock",
    header: "Stock",
    render: (product) => {
      const tone =
        product.stock === "Bajo"
          ? "bg-amber-50 text-amber-700"
          : product.stock === "Medio"
            ? "bg-blue-50 text-primary"
            : "bg-green-50 text-secondary";

      return <span className={`rounded-2xl px-2.5 py-1 text-xs font-medium ${tone}`}>{product.stock}</span>;
    }
  }
];

export function DashboardPage() {
  return (
    <>
      <section className="surface-card relative overflow-hidden animate-rise-in">
        <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-green-300/20 blur-3xl" />
        <div className="grid gap-0 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="relative p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow bg-blue-50 text-primary">
                Centro de Operaciones
              </span>
              <span className="eyebrow bg-green-50 text-secondary">
                <span className="mr-2 inline-flex align-middle"><span className="live-dot" /></span>
                Operacion en vivo
              </span>
            </div>
            <h2 className="gradient-title mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Inteligencia comercial para vender mas en la tienda de barrio.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Movimiento del dia, inventario, rotacion y alertas se convierten en decisiones simples para el tendero.
            </p>
            <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
              {[
                ["+18%", "Movimiento vs ayer"],
                ["17", "Reposiciones sugeridas"],
                ["Q 1,340", "Ganancia estimada"]
              ].map(([value, label]) => (
                <div key={label} className="glass-panel motion-lane px-4 py-3">
                  <p className="animate-count-pop text-2xl font-semibold tracking-tight text-slate-950">{value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="primary-action"
                type="button"
              >
                <LineChart className="h-4 w-4" />
                Ver resumen
              </button>
              <button
                className="secondary-action"
                type="button"
              >
                <CalendarDays className="h-4 w-4" />
                Hoy, 27 mayo
              </button>
            </div>
          </div>
          <div className="urban-panel relative rounded-none border-0 border-t border-slate-200 p-6 lg:border-l lg:border-t-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(37,99,235,.35),transparent_34%),radial-gradient(circle_at_78%_72%,rgba(22,163,74,.26),transparent_30%)]" />
            <div className="relative">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Activity className="h-4 w-4 text-green-300" />
              Pulso comercial
            </p>
            <div className="mt-6">
              <Chart data={storePulse} variant="progress" />
            </div>
            <div className="mt-6 space-y-3">
              <Insight icon={Sparkles} title="Insight automatico" text="Tortrix y Agua Salvavidas estan acelerando rotacion en horario de almuerzo." />
              <Insight icon={Truck} title="Movimiento sugerido" text="Reponer Coca Cola retornable y Raptor antes del cierre para evitar quiebre manana." />
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4 animate-soft-in animate-delay-100">
        {metrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </section>

      <LiveActivityFeed compact />

      <SmartInsights compact />

      <section className="grid gap-8 xl:grid-cols-[1.25fr_0.75fr] animate-soft-in animate-delay-200">
        <div className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Productos mas vendidos</h3>
              <p className="mt-1 text-sm text-slate-500">Lo que mas se movio hoy en la tienda</p>
            </div>
            <button
              className="grid h-9 w-9 place-items-center rounded-2xl border border-slate-200 text-slate-600 transition hover:bg-app-bg hover:shadow-sm"
              type="button"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-5">
            <Table columns={productColumns} data={topProducts} getRowKey={(product) => product.name} />
          </div>
        </div>

        <InventoryAlerts alerts={alerts} />
      </section>

      <section className="grid gap-8 xl:grid-cols-[0.85fr_1.15fr] animate-soft-in animate-delay-300">
        <div className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Movimiento de la semana</h3>
              <p className="mt-1 text-sm text-slate-500">Para comparar si hoy va mejor</p>
            </div>
            <LineChart className="h-5 w-5 text-primary" />
          </div>
          <div className="mt-5">
            <Chart data={salesTrend} />
          </div>
        </div>

        <MapPlaceholder stores={storeMapPoints} />
      </section>

      <section className="surface-card p-6 animate-soft-in">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Inteligencia Comercial para proveedores</h3>
            <p className="mt-1 text-sm text-slate-500">Consumo por zona basado en movimiento comercial simulado</p>
          </div>
          <button
            className="secondary-action h-10"
            type="button"
          >
            <Settings className="h-4 w-4" />
            Configurar vista
          </button>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {providerReports.map((report) => (
            <div key={report.zone} className="rounded-2xl border border-white/70 bg-white/55 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-900">{report.zone}</p>
                <span className="rounded-2xl bg-green-50 px-2.5 py-1 text-xs font-semibold text-secondary">
                  {report.growth}
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-500">Categoria lider</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{report.category}</p>
              <p className="mt-3 text-sm text-slate-600">Demanda {report.demand.toLowerCase()}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Insight({ icon: Icon, title, text }: { icon: typeof Sparkles; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-3 backdrop-blur">
      <div className="flex items-center gap-2 text-sm font-semibold text-white">
        <Icon className="h-4 w-4 text-green-300" />
        {title}
      </div>
      <p className="mt-1 text-sm leading-5 text-slate-300">{text}</p>
    </div>
  );
}
