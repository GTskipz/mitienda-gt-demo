import type { InventoryProduct } from "../types";

export const inventoryProducts: InventoryProduct[] = [
  {
    id: "prd-001",
    name: "Tortrix limon 45g",
    category: "Snacks",
    currentStock: 42,
    minStock: 18,
    unit: "bolsas",
    cost: "Q 2.10",
    supplier: "Distribuidora Chapina"
  },
  {
    id: "prd-002",
    name: "Ranchitas queso",
    category: "Snacks",
    currentStock: 11,
    minStock: 20,
    unit: "bolsas",
    cost: "Q 2.25",
    supplier: "Mayoreo Central"
  },
  {
    id: "prd-003",
    name: "Coca Cola retornable",
    category: "Bebidas",
    currentStock: 18,
    minStock: 24,
    unit: "botellas",
    cost: "Q 4.75",
    supplier: "Ruta Zona 1"
  },
  {
    id: "prd-004",
    name: "Agua Salvavidas 600ml",
    category: "Bebidas",
    currentStock: 68,
    minStock: 24,
    unit: "botellas",
    cost: "Q 2.25",
    supplier: "Salvavidas"
  },
  {
    id: "prd-005",
    name: "Raptor lata",
    category: "Energeticas",
    currentStock: 5,
    minStock: 12,
    unit: "latas",
    cost: "Q 6.20",
    supplier: "Distribuidora Avenida Elena"
  },
  {
    id: "prd-006",
    name: "Señorial bolsa familiar",
    category: "Snacks",
    currentStock: 26,
    minStock: 20,
    unit: "bolsas",
    cost: "Q 7.40",
    supplier: "Despensa El Mercado"
  },
  {
    id: "prd-007",
    name: "Tampico 500ml",
    category: "Bebidas",
    currentStock: 14,
    minStock: 18,
    unit: "botellas",
    cost: "Q 3.10",
    supplier: "Ruta Sexta Avenida"
  },
  {
    id: "prd-008",
    name: "Ducales paquete",
    category: "Galletas",
    currentStock: 30,
    minStock: 16,
    unit: "paquetes",
    cost: "Q 3.85",
    supplier: "Abarrotería Don José"
  },
  {
    id: "prd-009",
    name: "Gallo lata",
    category: "Bebidas",
    currentStock: 22,
    minStock: 18,
    unit: "latas",
    cost: "Q 8.75",
    supplier: "Ruta Mercado Central"
  }
];
