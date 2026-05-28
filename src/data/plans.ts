import type { StorePlan } from "../types";

export const storePlans: StorePlan[] = [
  {
    id: "gratis",
    name: "Plan Gratis",
    price: "Q0/mes",
    description: "Para empezar a ordenar la tienda sin complicarse.",
    badge: "Ideal para probar",
    cta: "Empezar gratis",
    featured: false,
    benefits: [
      "Registro basico de productos",
      "Vista simple del Movimiento del Dia",
      "Alertas manuales de stock bajo",
      "Centro de Operaciones para una tienda"
    ]
  },
  {
    id: "pro",
    name: "Tienda Pro",
    price: "Q49/mes",
    description: "Para tenderos que quieren vender mejor y reponer a tiempo.",
    badge: "Mas recomendado",
    cta: "Simular upgrade",
    featured: true,
    benefits: [
      "Alertas automaticas de bajo inventario",
      "Insights Comerciales semanales faciles de leer",
      "Ranking de productos mas vendidos",
      "Ganancia estimada y tendencias",
      "Vista para decidir que comprar primero"
    ]
  }
];

export const planHighlights = [
  "Sin instalaciones complejas",
  "Lenguaje claro para tenderos",
  "Datos listos para decidir rapido"
];
