import { useMemo, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import {
  AlertTriangle,
  ArrowUpRight,
  CircleDollarSign,
  Filter,
  MapPinned,
  PackageSearch,
  Store,
  Target
} from "lucide-react";
import { opportunityMapCenter, opportunityProducts, stores } from "../data/opportunityMap";
import { LiveActivityFeed } from "../components/LiveActivityFeed";
import { SmartInsights } from "../components/SmartInsights";
import type { LeafletOpportunityStatus, LeafletOpportunityStore, OpportunityLevel, SalesLevel } from "../types";

const statusLabels: Record<LeafletOpportunityStatus, string> = {
  active: "Activo",
  low_stock: "Bajo stock",
  opportunity: "Sin producto"
};

const opportunityLabels: Record<OpportunityLevel, string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja"
};

const salesLabels: Record<SalesLevel, string> = {
  alta: "Alta",
  media: "Media",
  baja: "Baja"
};

const markerStyles: Record<LeafletOpportunityStatus | "high_sales", { color: string; className: string }> = {
  active: { color: "#16a34a", className: "opportunity-marker-green" },
  low_stock: { color: "#f59e0b", className: "opportunity-marker-yellow" },
  opportunity: { color: "#ef4444", className: "opportunity-marker-red" },
  high_sales: { color: "#2563eb", className: "opportunity-marker-blue" }
};

function createMarkerIcon(store: LeafletOpportunityStore, isSelected: boolean) {
  const style = store.sales === "alta" ? markerStyles.high_sales : markerStyles[store.status];
  const size = isSelected ? 38 : 30;

  return L.divIcon({
    className: "opportunity-marker-wrapper",
    html: `
      <div class="opportunity-marker ${style.className}" style="width:${size}px;height:${size}px;border-color:${style.color};">
        <span style="background:${style.color};"></span>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2]
  });
}

export function OpportunityMapPage() {
  const [selectedProduct, setSelectedProduct] = useState("Todos");
  const [selectedStatus, setSelectedStatus] = useState<"todos" | LeafletOpportunityStatus>("todos");
  const [selectedOpportunity, setSelectedOpportunity] = useState<"todas" | OpportunityLevel>("todas");
  const [selectedSales, setSelectedSales] = useState<"todas" | SalesLevel>("todas");
  const [selectedStoreId, setSelectedStoreId] = useState(stores[0].id);

  const filteredStores = useMemo(
    () =>
      stores.filter((store) => {
        const matchesProduct =
          selectedProduct === "Todos" ||
          store.products.includes(selectedProduct) ||
          store.missingProduct === selectedProduct;
        const matchesStatus = selectedStatus === "todos" || store.status === selectedStatus;
        const matchesOpportunity = selectedOpportunity === "todas" || store.opportunity === selectedOpportunity;
        const matchesSales = selectedSales === "todas" || store.sales === selectedSales;

        return matchesProduct && matchesStatus && matchesOpportunity && matchesSales;
      }),
    [selectedOpportunity, selectedProduct, selectedSales, selectedStatus]
  );

  const selectedStore = filteredStores.find((store) => store.id === selectedStoreId) ?? filteredStores[0] ?? stores[0];

  const metrics = useMemo(() => {
    const activeStores = stores.filter((store) => store.status === "active").length;
    const lowStockStores = stores.filter((store) => store.status === "low_stock").length;
    const highOpportunities = stores.filter((store) => store.opportunity === "alta").length;
    const totalMonthlySales = stores.reduce((sum, store) => sum + store.monthlySales, 0);

    return { activeStores, highOpportunities, lowStockStores, totalMonthlySales };
  }, []);

  return (
    <>
      <section className="surface-card relative overflow-hidden p-6 animate-rise-in sm:p-8">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-green-300/20 blur-3xl" />
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="relative">
            <span className="eyebrow bg-blue-50 text-primary">
              <span className="mr-2 inline-flex align-middle"><span className="live-dot" /></span>
              Mapa de Oportunidades
            </span>
            <h2 className="gradient-title mt-5 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Zona 1 en movimiento: tiendas, rotacion y oportunidades en tiempo real.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Mapa real con OpenStreetMap para visualizar tiendas registradas, oportunidades comerciales, bajo stock y movimiento alto.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <FilterSelect label="Producto" value={selectedProduct} onChange={setSelectedProduct}>
              {opportunityProducts.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </FilterSelect>

            <FilterSelect
              label="Estado"
              value={selectedStatus}
              onChange={(value) => setSelectedStatus(value as "todos" | LeafletOpportunityStatus)}
            >
              <option value="todos">Todos</option>
              <option value="active">Activo</option>
              <option value="low_stock">Bajo stock</option>
              <option value="opportunity">Sin producto</option>
            </FilterSelect>

            <FilterSelect
              label="Oportunidad"
              value={selectedOpportunity}
              onChange={(value) => setSelectedOpportunity(value as "todas" | OpportunityLevel)}
            >
              <option value="todas">Todas</option>
              <option value="alta">Alta</option>
              <option value="media">Media</option>
              <option value="baja">Baja</option>
            </FilterSelect>

            <FilterSelect
              label="Movimiento"
              value={selectedSales}
              onChange={(value) => setSelectedSales(value as "todas" | SalesLevel)}
            >
              <option value="todas">Todas</option>
              <option value="alta">Alta</option>
              <option value="media">Media</option>
              <option value="baja">Baja</option>
            </FilterSelect>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-5 animate-soft-in animate-delay-100">
        <OpportunityMetric icon={Store} label="Total de tiendas" value={stores.length.toString()} tone="blue" />
        <OpportunityMetric icon={Store} label="Tiendas activas" value={metrics.activeStores.toString()} tone="green" />
        <OpportunityMetric icon={AlertTriangle} label="Bajo stock" value={metrics.lowStockStores.toString()} tone="amber" />
        <OpportunityMetric icon={Target} label="Oportunidades altas" value={metrics.highOpportunities.toString()} tone="red" />
        <OpportunityMetric
          icon={CircleDollarSign}
              label="Movimiento mensual estimado"
          value={`Q ${metrics.totalMonthlySales.toLocaleString("en-US")}`}
          tone="blue"
        />
      </section>

      <LiveActivityFeed compact />

      <SmartInsights compact />

      <section className="grid gap-8 xl:grid-cols-[1fr_380px] animate-soft-in animate-delay-200">
        <div className="surface-card overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <MapPinned className="h-4 w-4" />
                Zona 1, Ciudad de Guatemala
              </div>
              <h3 className="mt-1 text-lg font-semibold tracking-tight">Mapa real con tiendas registradas</h3>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <Legend color="bg-green-500" label="Activo" />
              <Legend color="bg-amber-400" label="Bajo stock" />
              <Legend color="bg-red-500" label="Sin producto" />
              <Legend color="bg-primary" label="Movimiento alto" />
            </div>
          </div>

          <div className="relative h-[640px]">
            <MapContainer center={opportunityMapCenter} zoom={15} scrollWheelZoom className="h-full w-full">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapFocus store={selectedStore} />
              {filteredStores.map((store) => (
                <Marker
                  key={store.id}
                  position={store.position}
                  icon={createMarkerIcon(store, store.id === selectedStore.id)}
                  eventHandlers={{ click: () => setSelectedStoreId(store.id) }}
                >
                  <Popup className="modern-leaflet-popup">
                    <MarkerPopup store={store} onViewDetail={() => setSelectedStoreId(store.id)} />
                  </Popup>
                </Marker>
              ))}
            </MapContainer>

            <div className="heatmap-overlay">
              <div className="heat-zone heat-zone-hot h-52 w-52" style={{ left: "58%", top: "14%" }} />
              <div className="heat-zone heat-zone-sales h-64 w-64" style={{ left: "34%", top: "28%", animationDelay: "600ms" }} />
              <div className="heat-zone heat-zone-growth h-56 w-56" style={{ left: "18%", top: "50%", animationDelay: "1100ms" }} />
              <div className="heat-zone heat-zone-hot h-44 w-44" style={{ left: "66%", top: "58%", animationDelay: "1500ms" }} />
            </div>
            <div className="heat-ring h-36 w-36" style={{ left: "62%", top: "18%" }} />
            <div className="heat-ring h-44 w-44" style={{ left: "38%", top: "36%", animationDelay: "900ms" }} />
            <div className="heat-ring h-32 w-32" style={{ left: "22%", top: "58%", animationDelay: "1400ms" }} />

            <div className="pointer-events-none absolute left-4 top-4 rounded-2xl bg-card/95 px-4 py-3 text-sm font-semibold text-slate-700 shadow-soft backdrop-blur">
              <span className="mr-2 inline-flex align-middle"><span className="live-dot" /></span>
              {filteredStores.length} tiendas visibles
            </div>

            <div className="pointer-events-none absolute bottom-4 left-4 z-[470] max-w-sm rounded-2xl border border-white/70 bg-card/95 p-4 shadow-soft backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-semibold text-urban">
                <span className="live-dot" />
                Heatmap comercial activo
              </div>
              <div className="mt-3 grid gap-2 text-xs font-semibold text-slate-600 sm:grid-cols-3">
                <span className="inline-flex items-center gap-2 rounded-2xl bg-amber-50 px-2.5 py-1 text-amber-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-opportunity" />
                  Oportunidad
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl bg-blue-50 px-2.5 py-1 text-primary">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  Movimiento
                </span>
                <span className="inline-flex items-center gap-2 rounded-2xl bg-green-50 px-2.5 py-1 text-secondary">
                  <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                  Rotacion
                </span>
              </div>
            </div>

            {filteredStores.length === 0 && (
              <div className="absolute inset-0 grid place-items-center bg-urban/10 p-6 text-center backdrop-blur-[1px]">
                <div className="rounded-2xl bg-card/95 p-6 shadow-soft">
                  <PackageSearch className="mx-auto h-8 w-8 text-slate-400" />
                  <p className="mt-3 font-semibold text-slate-900">No hay tiendas con esos filtros</p>
                  <p className="mt-1 text-sm text-slate-500">Prueba otro producto, estado, oportunidad o movimiento.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <StoreDetailPanel store={selectedStore} />
      </section>
    </>
  );
}

function MapFocus({ store }: { store: LeafletOpportunityStore }) {
  const map = useMap();

  useMemo(() => {
    map.flyTo(store.position, Math.max(map.getZoom(), 15), { duration: 0.7 });
  }, [map, store]);

  return null;
}

function MarkerPopup({ store, onViewDetail }: { store: LeafletOpportunityStore; onViewDetail: () => void }) {
  return (
    <div className="min-w-[230px] p-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold text-slate-950">{store.name}</p>
          <p className="mt-1 text-xs text-slate-500">{store.address}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusTone(store.status)}`}>
          {statusLabels[store.status]}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-blue-50 p-2 text-primary">
          <p className="font-semibold">Movimiento</p>
          <p>{salesLabels[store.sales]}</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-2 text-slate-700">
          <p className="font-semibold">Oportunidad</p>
          <p>{opportunityLabels[store.opportunity]}</p>
        </div>
      </div>

      <button className="mt-3 w-full rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-white" onClick={onViewDetail} type="button">
        Ver detalle
      </button>
    </div>
  );
}

function StoreDetailPanel({ store }: { store: LeafletOpportunityStore }) {
  return (
    <aside className="surface-card metric-glow p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`eyebrow ${statusTone(store.status)}`}>{statusLabels[store.status]}</span>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{store.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{store.address}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">
            {store.position[0].toFixed(4)}, {store.position[1].toFixed(4)}
          </p>
        </div>
        <div className="icon-tile bg-blue-50 text-primary">
          <Store className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        <DetailRow label="Oportunidad" value={opportunityLabels[store.opportunity]} />
        <DetailRow label="Nivel de movimiento" value={salesLabels[store.sales]} />
        <DetailRow label="Movimiento mensual" value={`Q ${store.monthlySales.toLocaleString("en-US")}`} />
        <DetailRow label="Actualizacion" value={store.lastUpdate} />
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-900">Productos disponibles</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {store.products.map((product) => (
            <span key={product} className="rounded-2xl bg-blue-50 px-3 py-1 text-xs font-semibold text-primary">
              {product}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 shadow-[0_18px_36px_rgba(245,158,11,0.12)]">
        <p className="text-sm font-semibold text-amber-800">Producto recomendado</p>
        <p className="mt-1 text-lg font-semibold text-slate-950">{store.missingProduct}</p>
      </div>

      <div className="motion-lane mt-6 rounded-2xl bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <p className="text-sm font-semibold text-slate-900">Recomendacion comercial</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">{getSuggestedAction(store.status)}</p>
      </div>

      <button className="primary-action mt-6 w-full" type="button">
        Priorizar visita
      </button>
    </aside>
  );
}

function getSuggestedAction(status: LeafletOpportunityStatus) {
  if (status === "opportunity") {
    return "Visitar esta tienda para ofrecer producto faltante.";
  }

  if (status === "low_stock") {
    return "Priorizar reposicion esta semana.";
  }

  return "Mantener abastecimiento y revisar rotacion.";
}

function FilterSelect({
  label,
  value,
  children,
  onChange
}: {
  label: string;
  value: string;
  children: React.ReactNode;
  onChange: (value: string) => void;
}) {
  return (
    <label className="rounded-2xl border border-slate-200 bg-app-bg px-3 py-2 text-sm font-semibold text-slate-700 transition focus-within:border-primary focus-within:bg-card focus-within:shadow-sm">
      <span className="mb-1 flex items-center gap-1 text-xs text-slate-500">
        <Filter className="h-3.5 w-3.5" />
        {label}
      </span>
      <select className="w-full bg-transparent outline-none" value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}

function OpportunityMetric({
  icon: Icon,
  label,
  value,
  tone
}: {
  icon: typeof Store;
  label: string;
  value: string;
  tone: "green" | "amber" | "red" | "blue";
}) {
  const tones = {
    green: "bg-green-50 text-secondary",
    amber: "opportunity-badge",
    red: "bg-red-50 text-red-700",
    blue: "bg-blue-50 text-primary"
  };

  return (
    <article className="surface-card surface-card-hover group p-5">
      <div className={`icon-tile ${tones[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-4 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">{value}</p>
    </article>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-app-bg px-4 py-3">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-2xl bg-card/90 px-3 py-1 text-slate-700 shadow-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  );
}

function statusTone(status: LeafletOpportunityStatus) {
  if (status === "active") {
    return "bg-green-50 text-secondary";
  }

  if (status === "low_stock") {
    return "opportunity-badge";
  }

  return "bg-red-50 text-red-700";
}
