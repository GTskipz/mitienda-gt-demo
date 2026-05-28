import { useMemo, useState } from "react";
import { navItems, proveedorNavItems, tenderoNavItems } from "./data/navigation";
import { AppLayout } from "./layouts/AppLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { ExperienceSelectPage } from "./pages/ExperienceSelectPage";
import { InventoryPage } from "./pages/InventoryPage";
import { MockLoginPage } from "./pages/MockLoginPage";
import { OpportunityMapPage } from "./pages/OpportunityMapPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { ReportsPage } from "./pages/ReportsPage";
import { RoleHubPage } from "./pages/RoleHubPage";
import { StorePlansPage } from "./pages/StorePlansPage";
import { SupplierDashboardPage } from "./pages/SupplierDashboardPage";
import { SupplierPlansPage } from "./pages/SupplierPlansPage";
import type { DemoRole, DemoStage, Screen } from "./types";

const defaultScreenByRole: Record<DemoRole, Screen> = {
  tendero: "tienda",
  proveedor: "proveedores"
};

function App() {
  const [stage, setStage] = useState<DemoStage>("select");
  const [role, setRole] = useState<DemoRole | null>(null);
  const [activeScreen, setActiveScreen] = useState<Screen>("tienda");

  const currentNavItems = role === "proveedor" ? proveedorNavItems : role === "tendero" ? tenderoNavItems : navItems;

  const currentTitle = useMemo(
    () => currentNavItems.find((item) => item.id === activeScreen)?.label ?? "Centro de Operaciones",
    [activeScreen, currentNavItems]
  );

  function handleSelectRole(nextRole: DemoRole) {
    setRole(nextRole);
    setActiveScreen(defaultScreenByRole[nextRole]);
    setStage("login");
  }

  function handleLogin() {
    setStage("hub");
  }

  function handleChangeMode() {
    setRole(null);
    setActiveScreen("tienda");
    setStage("select");
  }

  function handleOpenScreen(screen: Screen) {
    setActiveScreen(screen);
    setStage("app");
  }

  if (stage === "select") {
    return <ExperienceSelectPage onSelectRole={handleSelectRole} />;
  }

  if (stage === "login" && role) {
    return <MockLoginPage role={role} onBack={handleChangeMode} onLogin={handleLogin} />;
  }

  if (stage === "hub" && role) {
    return <RoleHubPage role={role} onChangeMode={handleChangeMode} onOpenScreen={handleOpenScreen} />;
  }

  return (
    <AppLayout
      activeScreen={activeScreen}
      currentTitle={currentTitle}
      navItems={currentNavItems}
      role={role}
      onChangeMode={handleChangeMode}
      onScreenChange={setActiveScreen}
    >
      {activeScreen === "tienda" && <DashboardPage />}
      {activeScreen === "inventario" && <InventoryPage />}
      {activeScreen === "proveedores" && <SupplierDashboardPage />}
      {activeScreen === "mapa-oportunidades" && <OpportunityMapPage />}
      {activeScreen === "zonas" && <ReportsPage />}
      {activeScreen === "planes" && <StorePlansPage />}
      {activeScreen === "planes-proveedores" && <SupplierPlansPage />}
      {activeScreen !== "tienda" &&
        activeScreen !== "inventario" &&
        activeScreen !== "proveedores" &&
        activeScreen !== "mapa-oportunidades" &&
        activeScreen !== "zonas" &&
        activeScreen !== "planes" &&
        activeScreen !== "planes-proveedores" && <PlaceholderPage screen={activeScreen} />}
    </AppLayout>
  );
}

export default App;
