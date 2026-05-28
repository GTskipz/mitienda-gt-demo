import { ArrowLeft, LockKeyhole, UserRound } from "lucide-react";
import { BrandMark } from "../components/BrandMark";
import type { DemoRole } from "../types";

const loginConfig = {
  tendero: {
    title: "Ingresar como Tendero",
    email: "tienda@mitiendagt.com",
    button: "Entrar al Centro de Operaciones",
    tone: "blue"
  },
  proveedor: {
    title: "Ingresar como Proveedor",
    email: "proveedor@mitiendagt.com",
    button: "Entrar a la Red Comercial",
    tone: "green"
  }
} satisfies Record<DemoRole, { title: string; email: string; button: string; tone: "blue" | "green" }>;

export function MockLoginPage({
  role,
  onBack,
  onLogin
}: {
  role: DemoRole;
  onBack: () => void;
  onLogin: () => void;
}) {
  const config = loginConfig[role];
  const isTendero = role === "tendero";

  return (
    <main className="grid min-h-screen place-items-center bg-[linear-gradient(135deg,#f8fafc_0%,#eff6ff_55%,#ecfdf5_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <section className="w-full max-w-md animate-rise-in">
        <button
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-950"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft className="h-4 w-4" />
          Cambiar experiencia
        </button>

        <form
          className="surface-card p-6 sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <div className="flex items-center justify-between gap-4">
            <BrandMark size="md" />
            <div className={`grid h-11 w-11 place-items-center rounded-2xl ${isTendero ? "bg-blue-50 text-primary" : "bg-green-50 text-secondary"}`}>
              <LockKeyhole className="h-5 w-5" />
            </div>
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight">{config.title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Login simulado para el demo. No se valida informacion real ni se conecta a backend.
          </p>

          <label className="mt-7 block">
            <span className="text-sm font-semibold text-slate-700">Usuario simulado</span>
            <div className="mt-2 flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-app-bg px-4">
              <UserRound className="h-4 w-4 text-slate-400" />
              <input className="min-w-0 flex-1 bg-transparent text-sm outline-none" value={config.email} readOnly />
            </div>
          </label>

          <label className="mt-4 block">
            <span className="text-sm font-semibold text-slate-700">Password simulado</span>
            <div className="mt-2 flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-app-bg px-4">
              <LockKeyhole className="h-4 w-4 text-slate-400" />
              <input className="min-w-0 flex-1 bg-transparent text-sm outline-none" value="demo123" readOnly type="text" />
            </div>
          </label>

          <button className={isTendero ? "primary-action mt-7 w-full" : "success-action mt-7 w-full"} type="submit">
            {config.button}
          </button>
        </form>
      </section>
    </main>
  );
}
