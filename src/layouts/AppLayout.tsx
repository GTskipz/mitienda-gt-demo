import type { ReactNode } from "react";
import { Sidebar } from "../components/Sidebar";
import { Topbar } from "../components/Topbar";
import type { DemoRole, NavItem, Screen } from "../types";

type AppLayoutProps = {
  activeScreen: Screen;
  currentTitle: string;
  navItems: NavItem[];
  children: ReactNode;
  role: DemoRole | null;
  onChangeMode: () => void;
  onScreenChange: (screen: Screen) => void;
};

export function AppLayout({
  activeScreen,
  currentTitle,
  navItems,
  children,
  role,
  onChangeMode,
  onScreenChange
}: AppLayoutProps) {
  return (
    <div className="premium-shell min-h-screen bg-app-bg text-slate-950">
      <div className="flex min-h-screen">
        <Sidebar activeScreen={activeScreen} items={navItems} role={role} onChange={onScreenChange} onChangeMode={onChangeMode} />
        <main className="flex min-w-0 flex-1 flex-col lg:pl-72">
          <Topbar title={currentTitle} role={role} onChangeMode={onChangeMode} />
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-9 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            {children}
          </div>
        </main>
      </div>
      <button
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-urban px-4 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg lg:hidden"
        onClick={onChangeMode}
        type="button"
      >
        Cambiar modo
      </button>
    </div>
  );
}
