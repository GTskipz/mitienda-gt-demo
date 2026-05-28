import { Boxes, Home, MapPinned, ReceiptText, Users } from "lucide-react";
import type { Screen } from "../types";

const screenConfig = {
  inventario: {
    icon: Boxes,
    title: "Control de Inventario",
    body: "Vista preparada para stock, costos, productos por vencer y reposicion sugerida."
  },
  ventas: {
    icon: ReceiptText,
    title: "Movimiento del Dia",
    body: "Resumen de tickets, metodos de pago, horarios pico y tendencias semanales."
  },
  proveedores: {
    icon: Users,
    title: "Red Comercial",
    body: "Panel para mostrar rendimiento de marcas, pedidos sugeridos y cuentas por pagar."
  },
  zonas: {
    icon: MapPinned,
    title: "Inteligencia Comercial",
    body: "Lecturas agregadas para proveedores con demanda por categoria y crecimiento."
  },
  tienda: {
    icon: Home,
    title: "Centro de Operaciones",
    body: "Resumen principal."
  }
} satisfies Record<Screen, { icon: typeof Home; title: string; body: string }>;

type PlaceholderPageProps = {
  screen: Screen;
};

export function PlaceholderPage({ screen }: PlaceholderPageProps) {
  const config = screenConfig[screen];
  const Icon = config.icon;

  return (
    <section className="surface-card grid min-h-[520px] place-items-center p-8 text-center animate-rise-in">
      <div className="max-w-xl">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 text-primary shadow-sm">
          <Icon className="h-8 w-8" />
        </div>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight">{config.title}</h2>
        <p className="mt-3 text-base leading-7 text-slate-600">{config.body}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {["Resumen", "Alertas", "Inteligencia"].map((label) => (
            <button key={label} className="secondary-action" type="button">
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
