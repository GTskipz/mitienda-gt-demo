import type { LeafletOpportunityStore } from "../types";

export const opportunityMapCenter: [number, number] = [14.6349, -90.5069];

export const stores: LeafletOpportunityStore[] = [
  {
    id: 1,
    name: "Abarrotería Don José",
    address: "6a Avenida 10-12, Zona 1",
    position: [14.6345, -90.5071],
    status: "active",
    opportunity: "media",
    sales: "alta",
    monthlySales: 12800,
    products: ["Coca Cola retornable", "Tortrix", "Ducales"],
    missingProduct: "Agua Salvavidas",
    lastUpdate: "Hoy 9:30 AM"
  },
  {
    id: 2,
    name: "Tienda La Sexta",
    address: "Sexta Avenida y 11 Calle, Zona 1",
    position: [14.6352, -90.506],
    status: "low_stock",
    opportunity: "alta",
    sales: "media",
    monthlySales: 9400,
    products: ["Ranchitas", "Ducales", "Agua Salvavidas"],
    missingProduct: "Tortrix",
    lastUpdate: "Hoy 10:15 AM"
  },
  {
    id: 3,
    name: "Tienda El Portal",
    address: "Portal del Comercio, Zona 1",
    position: [14.6338, -90.5082],
    status: "opportunity",
    opportunity: "alta",
    sales: "baja",
    monthlySales: 5200,
    products: ["Azúcar", "Frijol", "Ducales"],
    missingProduct: "Coca Cola retornable",
    lastUpdate: "Ayer 4:45 PM"
  },
  {
    id: 4,
    name: "Mini Súper Central",
    address: "9a Calle 5-30, cerca del Parque Central",
    position: [14.6329, -90.5067],
    status: "active",
    opportunity: "baja",
    sales: "alta",
    monthlySales: 15600,
    products: ["Coca Cola retornable", "Raptor", "Tortrix", "Agua Salvavidas"],
    missingProduct: "Señorial",
    lastUpdate: "Hoy 8:50 AM"
  },
  {
    id: 5,
    name: "Despensa El Mercado",
    address: "Cerca del Mercado Central, Zona 1",
    position: [14.641, -90.5134],
    status: "low_stock",
    opportunity: "alta",
    sales: "alta",
    monthlySales: 18900,
    products: ["Coca Cola retornable", "Señorial", "Tampico"],
    missingProduct: "Agua Salvavidas",
    lastUpdate: "Hoy 11:20 AM"
  },
  {
    id: 6,
    name: "Tienda La Merced",
    address: "11 Avenida, La Merced, Zona 1",
    position: [14.6383, -90.5099],
    status: "active",
    opportunity: "media",
    sales: "media",
    monthlySales: 8700,
    products: ["Ducales", "Tortrix", "Tampico"],
    missingProduct: "Raptor",
    lastUpdate: "Ayer 2:10 PM"
  },
  {
    id: 7,
    name: "Abarrotería El Portal",
    address: "Portal del Comercio, Zona 1",
    position: [14.6394, -90.515],
    status: "opportunity",
    opportunity: "alta",
    sales: "media",
    monthlySales: 7600,
    products: ["Azúcar", "Aceite", "Ducales"],
    missingProduct: "Ranchitas",
    lastUpdate: "Hoy 12:05 PM"
  },
  {
    id: 8,
    name: "Mini Súper Central",
    address: "Frente al Parque Central, Zona 1",
    position: [14.637, -90.512],
    status: "active",
    opportunity: "media",
    sales: "alta",
    monthlySales: 14300,
    products: ["Coca Cola retornable", "Agua Salvavidas", "Ducales", "Raptor"],
    missingProduct: "Tortrix",
    lastUpdate: "Hoy 7:45 AM"
  },
  {
    id: 9,
    name: "Tienda Don Carlos",
    address: "12 Calle, Zona 1",
    position: [14.6317, -90.5115],
    status: "low_stock",
    opportunity: "media",
    sales: "baja",
    monthlySales: 4800,
    products: ["Café", "Ducales", "Tampico"],
    missingProduct: "Ranchitas",
    lastUpdate: "Ayer 6:30 PM"
  },
  {
    id: 10,
    name: "Abarrotería La 18",
    address: "18 Calle, Zona 1",
    position: [14.6269, -90.513],
    status: "opportunity",
    opportunity: "alta",
    sales: "media",
    monthlySales: 8100,
    products: ["Azúcar", "Frijol", "Aceite"],
    missingProduct: "Coca Cola retornable",
    lastUpdate: "Hoy 1:15 PM"
  },
  {
    id: 11,
    name: "Tienda El Calvario",
    address: "Cerca Iglesia El Calvario, Zona 1",
    position: [14.6295, -90.5162],
    status: "active",
    opportunity: "baja",
    sales: "media",
    monthlySales: 9900,
    products: ["Coca Cola retornable", "Tortrix", "Agua Salvavidas"],
    missingProduct: "Tampico",
    lastUpdate: "Hoy 9:05 AM"
  },
  {
    id: 12,
    name: "Abarrotería Don José",
    address: "Avenida Elena, Zona 1",
    position: [14.6365, -90.5188],
    status: "low_stock",
    opportunity: "alta",
    sales: "alta",
    monthlySales: 17100,
    products: ["Ranchitas", "Ducales", "Señorial", "Gallo"],
    missingProduct: "Coca Cola retornable",
    lastUpdate: "Hoy 10:40 AM"
  },
  {
    id: 13,
    name: "Tienda Las Flores",
    address: "4a Avenida, Zona 1",
    position: [14.6402, -90.5064],
    status: "active",
    opportunity: "media",
    sales: "media",
    monthlySales: 7300,
    products: ["Agua Salvavidas", "Tampico", "Ducales"],
    missingProduct: "Señorial",
    lastUpdate: "Ayer 5:00 PM"
  },
  {
    id: 14,
    name: "Abarrotería La Unión",
    address: "7a Avenida, Zona 1",
    position: [14.6284, -90.5084],
    status: "opportunity",
    opportunity: "alta",
    sales: "baja",
    monthlySales: 3900,
    products: ["Frijol", "Azúcar", "Ducales"],
    missingProduct: "Coca Cola retornable",
    lastUpdate: "Hoy 8:10 AM"
  },
  {
    id: 15,
    name: "Tienda La Económica",
    address: "15 Calle, Zona 1",
    position: [14.6299, -90.5101],
    status: "active",
    opportunity: "media",
    sales: "alta",
    monthlySales: 13700,
    products: ["Coca Cola retornable", "Tortrix", "Ducales", "Agua Salvavidas"],
    missingProduct: "Raptor",
    lastUpdate: "Hoy 11:55 AM"
  }
];

export const opportunityProducts = [
  "Todos",
  ...Array.from(new Set(stores.flatMap((store) => [...store.products, store.missingProduct]))).sort()
];
