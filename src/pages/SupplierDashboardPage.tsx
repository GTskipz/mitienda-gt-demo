import { BadgeDollarSign, MapPinned, PackageCheck, Store, TrendingUp, Truck } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Table, type TableColumn } from "../components/Table";
import { LiveActivityFeed } from "../components/LiveActivityFeed";
import { SmartInsights } from "../components/SmartInsights";
import {
  supplierCategoryShare,
  supplierSummary,
  supplierTopProductsByZone,
  supplierZoneSales
} from "../data/supplier";
import type { SupplierZoneProduct } from "../types";

const chartColors = ["#2563eb", "#16a34a", "#64748b", "#f59e0b", "#ef4444"];

const productColumns: TableColumn<SupplierZoneProduct>[] = [
  {
    key: "zone",
    header: "Zona",
    render: (row) => <span className="font-medium text-slate-900">{row.zone}</span>
  },
  {
    key: "product",
    header: "Producto lider",
    render: (row) => <span className="text-slate-700">{row.product}</span>
  },
  {
    key: "units",
    header: "Unidades",
    render: (row) => <span className="font-medium text-slate-800">{row.units.toLocaleString("en-US")}</span>
  },
  {
    key: "revenue",
    header: "Venta estimada",
    render: (row) => <span className="text-slate-600">{row.revenue}</span>
  }
];

export function SupplierDashboardPage() {
  return (
    <>
      <section className="surface-card relative overflow-hidden p-6 animate-rise-in sm:p-8">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-300/20 blur-3xl" />
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative">
            <span className="eyebrow bg-green-50 text-secondary">
              <span className="mr-2 inline-flex align-middle"><span className="live-dot" /></span>
              Red Comercial
            </span>
            <h2 className="gradient-title mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Inteligencia territorial para vender mejor por zona.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Vista enfocada en zonas con mas movimiento, productos lideres y tiendas activas para planificar rutas y compras.
            </p>
          </div>
          <button
            className="success-action"
            type="button"
          >
            <Truck className="h-4 w-4" />
            Planificar ruta
          </button>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4 animate-soft-in animate-delay-100">
        <DecisionCard
          icon={Store}
          label="Tiendas activas"
          value={supplierSummary.activeStores.toString()}
          detail="Comprando esta semana"
          tone="blue"
        />
        <DecisionCard
          icon={BadgeDollarSign}
          label="Movimiento estimado"
          value={supplierSummary.totalSales}
          detail="Zonas clave activas"
          tone="green"
        />
        <DecisionCard
          icon={MapPinned}
          label="Zona mas fuerte"
          value={supplierSummary.bestZone}
          detail="Mayor movimiento agregado"
          tone="slate"
        />
        <DecisionCard
          icon={PackageCheck}
          label="Oportunidad reposicion"
          value={supplierSummary.reorderOpportunity}
          detail="Productos con alta rotacion"
          tone="amber"
        />
      </section>

      <LiveActivityFeed compact />

      <SmartInsights compact />

      <section className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr] animate-soft-in animate-delay-200">
        <div className="surface-card p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">Zonas con mas movimiento</h3>
              <p className="mt-1 text-sm text-slate-500">Prioriza visitas donde hay mas demanda.</p>
            </div>
            <TrendingUp className="h-5 w-5 text-secondary" />
          </div>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={supplierZoneSales} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="zone" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `Q${Number(value) / 1000}k`} />
                <Tooltip
                  cursor={{ fill: "#f1f5f9" }}
                  formatter={(value) => [`Q ${Number(value).toLocaleString("en-US")}`, "Movimiento"]}
                />
                <Bar dataKey="sales" radius={[8, 8, 0, 0]}>
                  {supplierZoneSales.map((entry, index) => (
                    <Cell key={entry.zone} fill={chartColors[index % chartColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="surface-card p-6">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Mix de categorias</h3>
            <p className="mt-1 text-sm text-slate-500">Donde conviene enfocar inventario.</p>
          </div>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={supplierCategoryShare}
                  dataKey="value"
                  nameKey="category"
                  innerRadius={58}
                  outerRadius={92}
                  paddingAngle={3}
                >
                  {supplierCategoryShare.map((entry, index) => (
                    <Cell key={entry.category} fill={chartColors[index % chartColors.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Participacion"]} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {supplierCategoryShare.map((item, index) => (
              <div key={item.category} className="flex items-center justify-between rounded-2xl bg-app-bg px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: chartColors[index] }} />
                  <span className="text-sm font-medium text-slate-700">{item.category}</span>
                </div>
                <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr] animate-soft-in animate-delay-300">
        <div className="surface-card p-6">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Productos con mayor rotacion por zona</h3>
            <p className="mt-1 text-sm text-slate-500">Usa este ranking para preparar pedidos sugeridos.</p>
          </div>
          <div className="mt-5">
            <Table
              columns={productColumns}
              data={supplierTopProductsByZone}
              getRowKey={(row) => `${row.zone}-${row.product}`}
            />
          </div>
        </div>

        <div className="urban-panel p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow">
          <h3 className="text-lg font-semibold tracking-tight">Siguiente mejor accion</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Prioriza Zona 1 y Mercado Central esta semana. Ambas combinan alto volumen, crecimiento fuerte y suficientes tiendas activas para justificar ruta dedicada.
          </p>
          <div className="mt-5 space-y-3">
            {supplierZoneSales.slice(0, 3).map((zone, index) => (
              <div key={zone.zone} className="rounded-2xl border border-white/10 bg-card/10 p-4 transition-all duration-300 hover:bg-card/15">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{index + 1}. {zone.zone}</p>
                  <span className="rounded-2xl bg-green-500/15 px-2.5 py-1 text-xs font-semibold text-green-100">
                    +{zone.growth}%
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">
                  {zone.stores} tiendas activas - Q {zone.sales.toLocaleString("en-US")} en movimiento
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

type DecisionCardProps = {
  icon: typeof Store;
  label: string;
  value: string;
  detail: string;
  tone: "blue" | "green" | "slate" | "amber";
};

function DecisionCard({ icon: Icon, label, value, detail, tone }: DecisionCardProps) {
  const tones = {
    blue: "bg-blue-50 text-primary",
    green: "bg-green-50 text-secondary",
    slate: "bg-blue-50 text-primary",
    amber: "opportunity-badge"
  };

  return (
    <article className="surface-card surface-card-hover group p-5">
      <div className={`icon-tile ${tones[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-5 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{detail}</p>
    </article>
  );
}
