import type { LucideIcon } from "lucide-react";

export type DemoRole = "tendero" | "proveedor";

export type DemoStage = "select" | "login" | "hub" | "app";

export type Screen =
  | "tienda"
  | "inventario"
  | "ventas"
  | "proveedores"
  | "zonas"
  | "planes"
  | "planes-proveedores"
  | "mapa-oportunidades";

export type NavItem = {
  id: Screen;
  label: string;
  icon: LucideIcon;
};

export type HubItem = {
  id: Screen;
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "blue" | "green" | "slate" | "amber";
};

export type StatMetric = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  detail: string;
  icon: LucideIcon;
};

export type Product = {
  name: string;
  units: number;
  revenue: string;
  stock: "Alto" | "Medio" | "Bajo";
};

export type InventoryProduct = {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  unit: string;
  cost: string;
  supplier: string;
};

export type InventoryAlert = {
  product: string;
  amount: string;
  urgency: string;
};

export type ProviderReport = {
  zone: string;
  demand: "Alta" | "Media" | "Baja";
  category: string;
  growth: string;
};

export type StoreMapPoint = {
  id: string;
  name: string;
  zone: string;
  salesLevel: "Alto" | "Medio" | "Bajo";
  salesAmount: string;
  x: number;
  y: number;
};

export type SupplierZoneSale = {
  zone: string;
  sales: number;
  stores: number;
  growth: number;
};

export type SupplierZoneProduct = {
  zone: string;
  product: string;
  units: number;
  revenue: string;
};

export type SupplierCategoryShare = {
  category: string;
  value: number;
};

export type ReportProductRanking = {
  zone: string;
  product: string;
  category: string;
  units: number;
  sales: number;
  growth: number;
};

export type StorePlan = {
  id: string;
  name: string;
  price: string;
  description: string;
  badge: string;
  cta: string;
  featured: boolean;
  benefits: string[];
};

export type SupplierPlan = {
  id: string;
  name: string;
  price: string;
  description: string;
  badge: string;
  cta: string;
  featured: boolean;
  benefits: string[];
};

export type OpportunityStatus = "activo" | "bajo-stock" | "sin-producto";

export type OpportunityLevel = "alta" | "media" | "baja";

export type LeafletOpportunityStatus = "active" | "low_stock" | "opportunity";

export type SalesLevel = "alta" | "media" | "baja";

export type OpportunityStore = {
  id: string;
  name: string;
  address: string;
  products: string[];
  estimatedSales: number;
  opportunity: OpportunityLevel;
  status: OpportunityStatus;
  x: number;
  y: number;
};

export type LeafletOpportunityStore = {
  id: number;
  name: string;
  address: string;
  position: [number, number];
  status: LeafletOpportunityStatus;
  opportunity: OpportunityLevel;
  sales: SalesLevel;
  monthlySales: number;
  products: string[];
  missingProduct: string;
  lastUpdate: string;
};

export type ChartPoint = {
  label: string;
  value: number;
};

export type LiveActivityEvent = {
  id: string;
  type: "sales" | "stock" | "opportunity" | "growth" | "route" | "rotation";
  title: string;
  detail: string;
  timestamp: string;
};

export type SmartInsight = {
  id: string;
  title: string;
  detail: string;
  type: "demand" | "opportunity" | "stock" | "growth" | "route";
  confidence: number;
};
