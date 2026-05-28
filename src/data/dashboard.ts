import { BadgeDollarSign, PackageSearch, ShoppingCart, Trophy } from "lucide-react";
import type { ChartPoint, InventoryAlert, Product, ProviderReport, StatMetric, StoreMapPoint } from "../types";

export const metrics: StatMetric[] = [
  {
    label: "Movimiento del dia",
    value: "Q 4,820",
    change: "+18%",
    trend: "up",
    detail: "128 movimientos registrados hoy",
    icon: ShoppingCart
  },
  {
    label: "Productos bajos en stock",
    value: "17",
    change: "-6",
    trend: "down",
    detail: "Revisar bebidas frias y snacks",
    icon: PackageSearch
  },
  {
    label: "Producto mas vendido",
    value: "Tortrix",
    change: "164 uds",
    trend: "up",
    detail: "Mayor salida en Sexta Avenida",
    icon: Trophy
  },
  {
    label: "Ganancia estimada",
    value: "Q 1,340",
    change: "+12%",
    trend: "up",
    detail: "Despues de costo estimado",
    icon: BadgeDollarSign
  }
];

export const storePulse: ChartPoint[] = [
  { label: "Movimiento por hora", value: 82 },
  { label: "Stock saludable", value: 74 },
  { label: "Demanda prevista", value: 91 }
];

export const salesTrend: ChartPoint[] = [
  { label: "Lun", value: 64 },
  { label: "Mar", value: 78 },
  { label: "Mie", value: 72 },
  { label: "Jue", value: 88 },
  { label: "Vie", value: 96 },
  { label: "Sab", value: 84 },
  { label: "Dom", value: 69 }
];

export const topProducts: Product[] = [
  { name: "Tortrix limon 45g", units: 164, revenue: "Q 820", stock: "Alto" },
  { name: "Coca Cola retornable", units: 142, revenue: "Q 710", stock: "Medio" },
  { name: "Ranchitas queso", units: 118, revenue: "Q 590", stock: "Bajo" },
  { name: "Agua Salvavidas 600ml", units: 96, revenue: "Q 480", stock: "Medio" }
];

export const alerts: InventoryAlert[] = [
  { product: "Raptor lata", amount: "6 unidades", urgency: "Reponer hoy" },
  { product: "Agua Salvavidas 600ml", amount: "9 unidades", urgency: "Alta rotacion" },
  { product: "Señorial bolsa familiar", amount: "5 unidades", urgency: "Proveedor sugerido" }
];

export const providerReports: ProviderReport[] = [
  { zone: "Zona 1", demand: "Alta", category: "Bebidas frias", growth: "+24%" },
  { zone: "Mercado Central", demand: "Alta", category: "Snacks", growth: "+31%" },
  { zone: "Avenida Elena", demand: "Media", category: "Energeticas", growth: "+13%" }
];

export const storeMapPoints: StoreMapPoint[] = [
  {
    id: "store-001",
    name: "Abarrotería Don José",
    zone: "Zona 1",
    salesLevel: "Alto",
    salesAmount: "Q 4,820",
    x: 46,
    y: 34
  },
  {
    id: "store-002",
    name: "Tienda La Sexta",
    zone: "Sexta Avenida",
    salesLevel: "Alto",
    salesAmount: "Q 3,970",
    x: 24,
    y: 48
  },
  {
    id: "store-003",
    name: "Mini Súper Central",
    zone: "Parque Central",
    salesLevel: "Medio",
    salesAmount: "Q 2,880",
    x: 58,
    y: 22
  },
  {
    id: "store-004",
    name: "Tienda El Portal",
    zone: "La Merced",
    salesLevel: "Medio",
    salesAmount: "Q 2,940",
    x: 68,
    y: 67
  },
  {
    id: "store-005",
    name: "Despensa El Mercado",
    zone: "Mercado Central",
    salesLevel: "Alto",
    salesAmount: "Q 5,430",
    x: 35,
    y: 70
  }
];
