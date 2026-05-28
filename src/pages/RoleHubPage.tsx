import { ArrowRight, BarChart3, Boxes, CreditCard, Home, MapPinned, Repeat2, Truck } from "lucide-react";
import type { DemoRole, HubItem, Screen } from "../types";

const tenderoItems: HubItem[] = [
  {
    id: "tienda",
    title: "Centro de Operaciones",
    description: "Movimiento del dia, ganancia estimada, productos destacados y alertas accionables.",
    icon: Home,
    tone: "blue"
  },
  {
    id: "inventario",
    title: "Control de Inventario",
    description: "Stock actual, productos bajos y acciones de reposicion.",
    icon: Boxes,
    tone: "green"
  },
  {
    id: "ventas",
    title: "Movimiento del Dia",
    description: "Vista preparada para tickets, horarios pico y resumen comercial.",
    icon: BarChart3,
    tone: "slate"
  },
  {
    id: "planes",
    title: "Planes para Tenderos",
    description: "Opciones simples para empezar gratis o pasar a Tienda Pro.",
    icon: CreditCard,
    tone: "amber"
  }
];

const proveedorItems: HubItem[] = [
  {
    id: "proveedores",
    title: "Red Comercial",
    description: "KPIs de tiendas activas, zonas fuertes y decisiones comerciales.",
    icon: Truck,
    tone: "green"
  },
  {
    id: "mapa-oportunidades",
    title: "Mapa de Oportunidades",
    description: "Tiendas de Zona 1, bajo stock, movimiento alto y oportunidades sin producto.",
    icon: MapPinned,
    tone: "blue"
  },
  {
    id: "zonas",
    title: "Inteligencia Comercial",
    description: "Movimiento por zona, ranking de productos e insights comerciales para decidir mejor.",
    icon: BarChart3,
    tone: "slate"
  },
  {
    id: "planes-proveedores",
    title: "Planes para Proveedores",
    description: "Planes B2B para reportes, mapas de calor y exportacion de datos.",
    icon: CreditCard,
    tone: "amber"
  }
];

export function RoleHubPage({
  role,
  onChangeMode,
  onOpenScreen
}: {
  role: DemoRole;
  onChangeMode: () => void;
  onOpenScreen: (screen: Screen) => void;
}) {
  const isTendero = role === "tendero";
  const items = isTendero ? tenderoItems : proveedorItems;

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#f8fafc_0%,#eff6ff_52%,#ecfdf5_100%)] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="surface-card p-6 animate-rise-in sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
            <span className={`eyebrow ${isTendero ? "bg-blue-50 text-primary" : "bg-green-50 text-secondary"}`}>
              Modo actual: {isTendero ? "Tendero" : "Proveedor"}
            </span>
              <h1 className="gradient-title mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
                {isTendero ? "Panel inicial para tiendas" : "Panel inicial para proveedores"}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                {isTendero
                  ? "Empieza por el Centro de Operaciones o explora Control de Inventario, Movimiento del Dia y planes."
                  : "Explora Mapa de Oportunidades, Inteligencia Comercial, Red Comercial y planes B2B."}
              </p>
            </div>

            <button className="secondary-action" onClick={onChangeMode} type="button">
              <Repeat2 className="h-4 w-4" />
              Cambiar modo
            </button>
          </div>
        </header>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4 animate-soft-in animate-delay-100">
          {items.map((item) => (
            <HubCard key={item.id} item={item} onOpen={() => onOpenScreen(item.id)} />
          ))}
        </section>
      </div>
    </main>
  );
}

function HubCard({ item, onOpen }: { item: HubItem; onOpen: () => void }) {
  const Icon = item.icon;
  const tones = {
    blue: "bg-blue-50 text-primary",
    green: "bg-green-50 text-secondary",
    slate: "bg-blue-50 text-primary",
    amber: "opportunity-badge"
  };

  return (
    <article className="surface-card surface-card-hover group flex min-h-[280px] flex-col p-6">
      <div className={`icon-tile h-14 w-14 ${tones[item.tone]}`}>
        <Icon className="h-7 w-7" />
      </div>
      <h2 className="mt-6 text-xl font-semibold tracking-tight">{item.title}</h2>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
      <button className="secondary-action mt-6 w-full" onClick={onOpen} type="button">
        Abrir
        <ArrowRight className="h-4 w-4" />
      </button>
    </article>
  );
}
