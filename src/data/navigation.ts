import { BarChart3, BriefcaseBusiness, ClipboardList, CreditCard, Home, MapPinned, Truck } from "lucide-react";
import type { NavItem } from "../types";

export const navItems: NavItem[] = [
  { id: "tienda", label: "Centro de Operaciones", icon: Home },
  { id: "inventario", label: "Control de Inventario", icon: ClipboardList },
  { id: "ventas", label: "Movimiento del Dia", icon: BarChart3 },
  { id: "proveedores", label: "Red Comercial", icon: Truck },
  { id: "mapa-oportunidades", label: "Mapa de Oportunidades", icon: MapPinned },
  { id: "zonas", label: "Inteligencia Comercial", icon: MapPinned },
  { id: "planes", label: "Planes Tenderos", icon: CreditCard },
  { id: "planes-proveedores", label: "Planes Proveedores", icon: BriefcaseBusiness }
];

export const tenderoNavItems: NavItem[] = navItems.filter((item) =>
  ["tienda", "inventario", "ventas", "planes"].includes(item.id)
);

export const proveedorNavItems: NavItem[] = navItems.filter((item) =>
  ["proveedores", "mapa-oportunidades", "zonas", "planes-proveedores"].includes(item.id)
);
