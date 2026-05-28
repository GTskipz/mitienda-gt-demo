import { Check, CircleDollarSign, Sparkles, Store, TrendingUp } from "lucide-react";
import { planHighlights, storePlans } from "../data/plans";
import type { StorePlan } from "../types";

export function StorePlansPage() {
  return (
    <>
      <section className="surface-card overflow-hidden animate-rise-in">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <span className="eyebrow bg-blue-50 text-primary">Planes para Tenderos</span>
            <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Empieza gratis y crece cuando tu tienda lo necesite.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              Planes simples para llevar Control de Inventario, Movimiento del Dia y alertas sin lenguaje tecnico ni procesos complicados.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button className="primary-action" type="button">
                <Store className="h-4 w-4" />
                Empezar gratis
              </button>
              <button className="secondary-action" type="button">
                <Sparkles className="h-4 w-4" />
                Simular upgrade
              </button>
            </div>
          </div>

          <div className="urban-panel rounded-none border-0 border-t border-slate-200 p-6 lg:border-l lg:border-t-0 lg:p-8">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <TrendingUp className="h-6 w-6 text-green-300" />
                </div>
                <p className="mt-5 text-sm font-medium text-slate-300">Beneficio principal</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  Menos productos agotados, mas decisiones claras.
                </h3>
              </div>

              <div className="space-y-3">
                {planHighlights.map((highlight) => (
                  <div key={highlight} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                    <Check className="h-4 w-4 text-green-300" />
                    <span className="text-sm text-slate-200">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2 animate-soft-in animate-delay-100">
        {storePlans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} />
        ))}
      </section>

      <section className="surface-card p-6 animate-soft-in animate-delay-200">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-slate-950">Pensado para dueños de tienda</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              MiTienda GT no busca llenar la pantalla de datos. Muestra lo que ayuda a vender, reponer y entender el negocio del dia a dia.
            </p>
          </div>
          <div className="rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold text-secondary">
            Sin tarjeta en el plan gratis
          </div>
        </div>
      </section>
    </>
  );
}

function PlanCard({ plan }: { plan: StorePlan }) {
  return (
    <article
      className={`surface-card surface-card-hover group relative p-6 ${
        plan.featured ? "border-primary/40 ring-4 ring-blue-50" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`eyebrow ${plan.featured ? "bg-blue-50 text-primary" : "bg-green-50 text-secondary"}`}>
            {plan.badge}
          </span>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">{plan.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{plan.description}</p>
        </div>
        <div className={`icon-tile ${plan.featured ? "bg-blue-50 text-primary" : "bg-green-50 text-secondary"}`}>
          <CircleDollarSign className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-7 flex items-end gap-2">
        <p className="text-4xl font-semibold tracking-tight text-slate-950">{plan.price}</p>
      </div>

      <ul className="mt-7 space-y-3">
        {plan.benefits.map((benefit) => (
          <li key={benefit} className="flex gap-3 text-sm leading-6 text-slate-700">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-50 text-secondary">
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
