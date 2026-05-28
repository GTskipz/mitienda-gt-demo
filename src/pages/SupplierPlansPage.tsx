import { ArrowUpRight, BarChart3, Building2, Check, Database, Map, ShieldCheck } from "lucide-react";
import { supplierPlanHighlights, supplierPlans } from "../data/supplierPlans";
import type { SupplierPlan } from "../types";

export function SupplierPlansPage() {
  return (
    <>
      <section className="surface-card overflow-hidden animate-rise-in">
        <div className="grid gap-0 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <span className="eyebrow bg-blue-50 text-primary">Planes para Proveedores</span>
            <h2 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Inteligencia comercial para vender mejor por zona.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Inteligencia Comercial, mapas de calor y tendencias para que proveedores decidan donde crecer, que producto impulsar y que ruta priorizar.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button className="primary-action" type="button">
                <Building2 className="h-4 w-4" />
                Solicitar demo
              </button>
              <button className="secondary-action" type="button">
                <BarChart3 className="h-4 w-4" />
                Ver inteligencia
              </button>
            </div>
          </div>

          <div className="urban-panel rounded-none border-0 border-t border-slate-200 p-6 lg:p-8 xl:border-l xl:border-t-0">
            <div className="grid h-full content-between gap-8">
              <div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Map className="h-6 w-6 text-blue-300" />
                </div>
                <p className="mt-5 text-sm font-medium text-slate-300">Vista ejecutiva</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  Convierte consumo de tiendas en decisiones de expansion.
                </h3>
              </div>

              <div className="grid gap-3">
                {supplierPlanHighlights.map((highlight) => (
                  <div key={highlight} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                    <Check className="h-4 w-4 text-blue-300" />
                    <span className="text-sm text-slate-200">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3 animate-soft-in animate-delay-100">
        {supplierPlans.map((plan) => (
          <SupplierPlanCard key={plan.id} plan={plan} />
        ))}
      </section>

      <section className="surface-card p-6 animate-soft-in animate-delay-200">
        <div className="grid gap-5 md:grid-cols-3">
          <FeaturePill icon={Map} title="Mapas de calor" body="Detecta concentraciones de demanda por zona." />
          <FeaturePill icon={ArrowUpRight} title="Tendencias" body="Ve crecimiento y caidas antes de planificar rutas." />
          <FeaturePill icon={Database} title="Exportacion" body="Comparte datos con equipos comerciales y gerencia." />
        </div>
      </section>
    </>
  );
}

function SupplierPlanCard({ plan }: { plan: SupplierPlan }) {
  return (
    <article
      className={`surface-card surface-card-hover group flex flex-col p-6 ${
        plan.featured ? "border-primary/40 ring-4 ring-blue-50" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`eyebrow ${plan.featured ? "bg-blue-50 text-primary" : "bg-slate-100 text-slate-700"}`}>
            {plan.badge}
          </span>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{plan.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{plan.description}</p>
        </div>
        <div className={`icon-tile ${plan.featured ? "bg-blue-50 text-primary" : "bg-slate-100 text-slate-700"}`}>
          <ShieldCheck className="h-5 w-5" />
        </div>
      </div>

      <p className="mt-7 text-4xl font-semibold tracking-tight text-slate-950">{plan.price}</p>

      <ul className="mt-7 flex-1 space-y-3">
        {plan.benefits.map((benefit) => (
          <li key={benefit} className="flex gap-3 text-sm leading-6 text-slate-700">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blue-50 text-primary">
              <Check className="h-3.5 w-3.5" />
            </span>
            {benefit}
          </li>
        ))}
      </ul>

      <button className={plan.featured ? "primary-action mt-8 w-full" : "secondary-action mt-8 w-full"} type="button">
        {plan.cta}
      </button>
    </article>
  );
}

function FeaturePill({ icon: Icon, title, body }: { icon: typeof Map; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-app-bg p-4">
      <div className="icon-tile bg-blue-50 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
    </div>
  );
}
