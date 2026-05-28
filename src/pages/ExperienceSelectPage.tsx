import { ArrowRight, Check, Store, Truck } from "lucide-react";
import { BrandMark } from "../components/BrandMark";
import type { DemoRole } from "../types";

const experiences = [
  {
    role: "tendero",
    title: "Soy Tendero",
    description: "Controla inventario, movimiento diario, alertas de bajo stock y ganancias desde una app simple.",
    icon: Store,
    cta: "Entrar como Tendero",
    tone: "blue",
    benefits: ["Control de Inventario", "Movimiento del Dia", "Alertas de productos agotados", "Lecturas simples"]
  },
  {
    role: "proveedor",
    title: "Soy Proveedor",
    description: "Visualiza tiendas, zonas de oportunidad, productos con alta rotacion e inteligencia de consumo.",
    icon: Truck,
    cta: "Entrar como Proveedor",
    tone: "green",
    benefits: ["Mapa de Oportunidades", "Inteligencia por zona", "Productos con alta rotacion", "Tiendas con bajo stock"]
  }
] satisfies Array<{
  role: DemoRole;
  title: string;
  description: string;
  icon: typeof Store;
  cta: string;
  tone: "blue" | "green";
  benefits: string[];
}>;

export function ExperienceSelectPage({ onSelectRole }: { onSelectRole: (role: DemoRole) => void }) {
  return (
    <main className="premium-shell route-pattern min-h-screen bg-[linear-gradient(135deg,#f8fafc_0%,#eff6ff_52%,#ecfdf5_100%)] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center">
        <section className="relative text-center animate-rise-in">
          <div className="mx-auto flex justify-center animate-float">
            <BrandMark size="lg" />
          </div>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-primary">MiTienda GT · Guatemala retail intelligence</p>
          <h1 className="gradient-title mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            La tecnologia que moderniza las tiendas de barrio.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
            Elige como quieres presentar el demo: operacion diaria de tienda o inteligencia comercial para proveedores.
          </p>
          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-3 text-xs font-semibold text-slate-600">
            {["Zona 1", "Tiendas de barrio", "Rutas de reparto", "Movimiento comercial"].map((item) => (
              <span key={item} className="glass-panel px-3 py-2">
                <span className="mr-2 inline-flex align-middle"><span className="live-dot" /></span>
                {item}
              </span>
            ))}
          </div>
          <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              ["Mapa comercial", "Tiendas, rutas y zonas urbanas conectadas."],
              ["Datos cercanos", "Lenguaje simple para decisiones del dia a dia."],
              ["Crecimiento local", "Tecnologia accesible para comercio guatemalteco."]
            ].map(([title, body]) => (
              <div key={title} className="glass-panel px-4 py-3 text-left">
                <p className="text-sm font-semibold text-slate-950">{title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2 animate-soft-in animate-delay-100">
          {experiences.map((experience) => {
            const Icon = experience.icon;
            const isTendero = experience.role === "tendero";

            return (
              <article key={experience.role} className="surface-card surface-card-hover group relative overflow-hidden p-6 sm:p-8">
                <div className={`absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl ${isTendero ? "bg-blue-300/30" : "bg-green-300/30"}`} />
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl shadow-sm ${isTendero ? "bg-blue-50 text-primary" : "bg-green-50 text-secondary"}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight">{experience.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{experience.description}</p>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {experience.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 rounded-2xl bg-app-bg px-3 py-2 text-sm font-medium text-slate-700">
                      <Check className={`h-4 w-4 ${isTendero ? "text-primary" : "text-secondary"}`} />
                      {benefit}
                    </div>
                  ))}
                </div>

                <button
                  className={isTendero ? "primary-action mt-8 w-full" : "success-action mt-8 w-full"}
                  onClick={() => onSelectRole(experience.role)}
                  type="button"
                >
                  {experience.cta}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
