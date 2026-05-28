import { PackageCheck, Repeat2 } from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { DemoRole, NavItem, Screen } from "../types";

type SidebarProps = {
  activeScreen: Screen;
  items: NavItem[];
  role: DemoRole | null;
  onChange: (screen: Screen) => void;
  onChangeMode: () => void;
};

export function Sidebar({ activeScreen, items, role, onChange, onChangeMode }: SidebarProps) {
  const roleLabel = role === "proveedor" ? "Proveedor" : role === "tendero" ? "Tendero" : "Sin modo";

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-white/70 bg-white/70 px-4 py-5 shadow-[20px_0_60px_rgba(15,23,42,0.05)] backdrop-blur-2xl lg:flex lg:flex-col">
      <div className="px-2 animate-soft-in">
        <BrandMark showWordmark />
      </div>

      <div className="glass-panel mt-6 p-3 animate-soft-in animate-delay-100">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Demo actual</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span
            className={`rounded-2xl px-3 py-1 text-sm font-semibold ${
              role === "proveedor" ? "bg-green-50 text-secondary" : "bg-blue-50 text-primary"
            }`}
          >
            <span className="mr-2 inline-flex align-middle"><span className="live-dot" /></span>
            {roleLabel}
          </span>
          <button
            className="inline-flex h-8 items-center gap-1.5 rounded-2xl border border-slate-200 bg-card px-2.5 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-sm"
            onClick={onChangeMode}
            type="button"
          >
            <Repeat2 className="h-3.5 w-3.5" />
            Cambiar
          </button>
        </div>
      </div>

      <nav className="mt-8 space-y-1.5 animate-soft-in animate-delay-100">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeScreen;

          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-left text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-blue-50 to-green-50 text-primary shadow-sm"
                  : "text-slate-600 hover:translate-x-1 hover:bg-white/80 hover:text-slate-950 hover:shadow-sm"
              }`}
              type="button"
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="motion-lane mt-auto rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-blue-50 p-4 shadow-sm animate-soft-in animate-delay-200">
        <div className="flex items-center gap-2 text-sm font-semibold text-green-800">
          <PackageCheck className="h-4 w-4" />
          Plan demo activo
        </div>
        <p className="mt-2 text-sm leading-5 text-secondary">
          Datos quemados listos para presentar flujos de tienda y proveedor.
        </p>
        <button
          className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-2xl bg-card px-3 text-sm font-semibold text-secondary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          onClick={onChangeMode}
          type="button"
        >
          <Repeat2 className="h-4 w-4" />
          Volver al inicio
        </button>
      </div>
    </aside>
  );
}
