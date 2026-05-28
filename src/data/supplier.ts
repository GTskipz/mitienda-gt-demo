import type { SupplierCategoryShare, SupplierZoneProduct, SupplierZoneSale } from "../types";

export const supplierZoneSales: SupplierZoneSale[] = [
  { zone: "Zona 1", sales: 48200, stores: 38, growth: 24 },
  { zone: "Mercado Central", sales: 42100, stores: 32, growth: 31 },
  { zone: "Sexta Avenida", sales: 39400, stores: 29, growth: 19 },
  { zone: "Avenida Elena", sales: 28700, stores: 24, growth: 16 },
  { zone: "El Calvario", sales: 21400, stores: 18, growth: 8 }
];

export const supplierTopProductsByZone: SupplierZoneProduct[] = [
  { zone: "Zona 1", product: "Tortrix limon 45g", units: 1240, revenue: "Q 6,200" },
  { zone: "Mercado Central", product: "Coca Cola retornable", units: 1120, revenue: "Q 8,960" },
  { zone: "Sexta Avenida", product: "Agua Salvavidas 600ml", units: 980, revenue: "Q 4,900" },
  { zone: "Avenida Elena", product: "Raptor lata", units: 620, revenue: "Q 5,580" },
  { zone: "El Calvario", product: "Gallo lata", units: 540, revenue: "Q 4,720" }
];

export const supplierCategoryShare: SupplierCategoryShare[] = [
  { category: "Snacks", value: 34 },
  { category: "Bebidas frias", value: 28 },
  { category: "Energeticas", value: 18 },
  { category: "Galletas", value: 12 },
  { category: "Abarrotes", value: 8 }
];

export const supplierSummary = {
  activeStores: 140,
  totalSales: "Q 179,800",
  bestZone: "Mercado Central",
  reorderOpportunity: "Q 41,500"
};
