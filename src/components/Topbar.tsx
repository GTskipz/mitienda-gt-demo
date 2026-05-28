import { Bell, ChevronDown, Menu, Repeat2, Search } from "lucide-react";
import type { DemoRole } from "../types";
import { BrandMark } from "./BrandMark";

type TopbarProps = {
  title: string;
  role: DemoRole | null;
  onChangeMode: () => void;
};

export function Topbar({ title, role, onChangeMode }: TopbarProps) {
  const roleLabel = role === "proveedor" ? "Proveedor" : role === "tendero" ? "Tendero" : "Sin modo";

  return (
    <header className="sticky top-0 z-10 border-b border-white/70 bg-white/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200 text-slate-600 transition hover:bg-app-bg lg:hidden" type="button">
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden sm:block lg:hidden">
            <BrandMark size="sm" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm text-slate-500">Centro de inteligencia comercial</p>
            <h1 className="truncate text-xl font-semibold tracking-tight">{title}</h1>
          </div>
        </div>

        <div className="hidden h-10 min-w-0 flex-1 max-w-md items-center gap-2 rounded-2xl border border-white/70 bg-white/60 px-3 shadow-sm transition focus-within:border-primary focus-within:bg-card focus-within:shadow-md md:flex">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
            placeholder="Buscar producto, movimiento o red comercial"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-2xl border border-white/70 bg-white/60 px-3 py-2 shadow-sm sm:flex">
            <span className="text-xs font-semibold text-slate-500">Demo actual:</span>
            <span
              className={`rounded-2xl px-2.5 py-1 text-xs font-semibold ${
                role === "proveedor" ? "bg-green-50 text-secondary" : "bg-blue-50 text-primary"
              }`}
            >
              {roleLabel}
            </span>
          </div>
          <button
            className="hidden h-10 items-center gap-2 rounded-2xl border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-app-bg hover:shadow-sm md:flex"
            onClick={onChangeMode}
            type="button"
          >
            <Repeat2 className="h-4 w-4" />
            Cambiar modo
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:bg-app-bg hover:shadow-sm" type="button">
            <Bell className="h-5 w-5" />
          </button>
          <button className="hidden h-10 items-center gap-2 rounded-2xl border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-app-bg hover:shadow-sm xl:flex" type="button">
            MiTienda Demo
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
