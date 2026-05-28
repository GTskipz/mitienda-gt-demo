import type { ReportProductRanking, SupplierZoneSale } from "../types";

export const reportZones = ["Todas", "Zona 1", "Mercado Central", "Sexta Avenida", "Avenida Elena", "El Calvario"];

export const reportSalesByZone: SupplierZoneSale[] = [
  { zone: "Zona 1", sales: 48200, stores: 38, growth: 24 },
  { zone: "Mercado Central", sales: 42100, stores: 32, growth: 31 },
  { zone: "Sexta Avenida", sales: 39400, stores: 29, growth: 19 },
  { zone: "Avenida Elena", sales: 28700, stores: 24, growth: 16 },
  { zone: "El Calvario", sales: 21400, stores: 18, growth: 8 }
];

export const reportProductRanking: ReportProductRanking[] = [
  { zone: "Zona 1", product: "Tortrix limon 45g", category: "Snacks", units: 1240, sales: 6200, growth: 18 },
  { zone: "Zona 1", product: "Coca Cola retornable", category: "Bebidas", units: 980, sales: 7840, growth: 15 },
  { zone: "Mercado Central", product: "Agua Salvavidas 600ml", category: "Bebidas", units: 1120, sales: 5600, growth: 22 },
  { zone: "Mercado Central", product: "Señorial bolsa familiar", category: "Snacks", units: 740, sales: 5180, growth: 9 },
  { zone: "Sexta Avenida", product: "Ranchitas queso", category: "Snacks", units: 1040, sales: 5200, growth: 19 },
  { zone: "Sexta Avenida", product: "Ducales paquete", category: "Galletas", units: 860, sales: 4300, growth: 11 },
  { zone: "Avenida Elena", product: "Raptor lata", category: "Energeticas", units: 620, sales: 5580, growth: 14 },
  { zone: "Avenida Elena", product: "Tampico 500ml", category: "Bebidas", units: 590, sales: 3540, growth: 10 },
  { zone: "El Calvario", product: "Gallo lata", category: "Bebidas", units: 540, sales: 4720, growth: 7 },
  { zone: "El Calvario", product: "Tortrix limon 45g", category: "Snacks", units: 430, sales: 2150, growth: 6 }
];
