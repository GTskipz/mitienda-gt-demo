import { AlertTriangle } from "lucide-react";
import type { InventoryAlert } from "../types";

type InventoryAlertsProps = {
  alerts: InventoryAlert[];
};

export function InventoryAlerts({ alerts }: InventoryAlertsProps) {
  return (
    <div className="surface-card p-6">
      <h3 className="text-lg font-semibold tracking-tight">Alertas de inventario</h3>
      <p className="mt-1 text-sm text-slate-500">Acciones sugeridas para hoy</p>
      <div className="mt-5 space-y-3">
        {alerts.map((alert) => (
          <div key={alert.product} className="rounded-2xl border border-amber-100 bg-amber-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-slate-900">{alert.product}</p>
                <p className="mt-1 text-sm text-slate-600">{alert.amount}</p>
              </div>
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
            </div>
            <p className="mt-3 text-sm font-medium text-amber-800">{alert.urgency}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
