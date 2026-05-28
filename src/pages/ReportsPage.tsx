import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowUpRight, Filter, LineChart, MapPinned, PackageSearch } from "lucide-react";
import { Table, type TableColumn } from "../components/Table";
import { reportProductRanking, reportSalesByZone, reportZones } from "../data/reports";
import type { ReportProductRanking } from "../types";

const rankingColumns: TableColumn<ReportProductRanking>[] = [
  {
    key: "product",
    header: "Producto",
    render: (row) => (
      <div>
        <p className="font-medium text-slate-900">{row.product}</p>
        <p className="mt-1 text-xs text-slate-500">{row.category}</p>
      </div>
    )
  },
  {
    key: "zone",
    header: "Zona",
    render: (row) => <span className="text-slate-700">{row.zone}</span>
  },
  {
    key: "units",
    header: "Unidades",
    render: (row) => <span className="font-semibold text-slate-900">{row.units.toLocaleString("en-US")}</span>
  },
  {
    key: "sales",
    header: "Movimiento",
    render: (row) => <span className="text-slate-700">Q {row.sales.toLocaleString("en-US")}</span>
  },
  {
    key: "growth",
    header: "Crecimiento",
    render: (row) => (
      <span className="inline-flex items-center gap-1 rounded-2xl bg-green-50 px-2.5 py-1 text-xs font-semibold text-secondary">
        <ArrowUpRight className="h-3.5 w-3.5" />
        {row.growth}%
      </span>
    )
  }
];

export function ReportsPage() {
  const [selectedZone, setSelectedZone] = useState("Todas");

  const filteredSales = useMemo(
    () => reportSalesByZone.filter((zone) => selectedZone === "Todas" || zone.zone === selectedZone),
    [selectedZone]
  );

  const filteredRanking = useMemo(
    () =>
      reportProductRanking
        .filter((row) => selectedZone === "Todas" || row.zone === selectedZone)
        .sort((a, b) => b.sales - a.sales),
    [selectedZone]
  );

  const totalSales = filteredSales.reduce((sum, zone) => sum + zone.sales, 0);
  const activeStores = filteredSales.reduce((sum, zone) => sum + zone.stores, 0);
  const topProduct = filteredRanking[0]?.product ?? "Sin datos";

  return (
    <>
      <section className="surface-card p-6 animate-rise-in sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="eyebrow bg-blue-50 text-primary">
              Inteligencia Comercial
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
              Lectura comercial por zona
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Compara movimiento por zona, encuentra productos lideres y filtra la informacion para decidir donde empujar inventario.
            </p>
          </div>

          <label className="flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-app-bg px-3 text-sm font-semibold text-slate-700 transition focus-within:border-primary focus-within:bg-card focus-within:shadow-sm">
            <Filter className="h-4 w-4 text-slate-500" />
            <select
              className="bg-transparent outline-none"
              value={selectedZone}
              onChange={(event) => setSelectedZone(event.target.value)}
            >
              {reportZones.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3 animate-soft-in animate-delay-100">
        <ReportMetric icon={LineChart} label="Movimiento filtrado" value={`Q ${totalSales.toLocaleString("en-US")}`} />
        <ReportMetric icon={MapPinned} label="Tiendas activas" value={activeStores.toString()} />
        <ReportMetric icon={PackageSearch} label="Producto lider" value={topProduct} />
      </section>

      <section className="surface-card p-6 animate-soft-in animate-delay-200">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">Grafica de movimiento por zona</h3>
            <p className="mt-1 text-sm text-slate-500">Vista comparativa para detectar zonas fuertes.</p>
          </div>
          <span className="rounded-2xl bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
            Filtro: {selectedZone}
          </span>
        </div>

        <div className="mt-5 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={filteredSales} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="zone" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} tickFormatter={(value) => `Q${Number(value) / 1000}k`} />
              <Tooltip
                cursor={{ fill: "#f8fafc" }}
                formatter={(value) => [`Q ${Number(value).toLocaleString("en-US")}`, "Movimiento"]}
              />
              <Bar dataKey="sales" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="surface-card p-6 animate-soft-in animate-delay-300">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Ranking de productos</h3>
          <p className="mt-1 text-sm text-slate-500">Ordenado por movimiento estimado para priorizar abastecimiento.</p>
        </div>
        <div className="mt-5">
          <Table
            columns={rankingColumns}
            data={filteredRanking}
            getRowKey={(row) => `${row.zone}-${row.product}`}
          />
        </div>
      </section>
    </>
  );
}

type ReportMetricProps = {
  icon: typeof LineChart;
  label: string;
  value: string;
};

function ReportMetric({ icon: Icon, label, value }: ReportMetricProps) {
  return (
    <article className="surface-card surface-card-hover group p-5">
      <div className="icon-tile bg-blue-50 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-slate-950">{value}</p>
    </article>
  );
}
