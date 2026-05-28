import type { SupplierPlan } from "../types";

export const supplierPlans: SupplierPlan[] = [
  {
    id: "basico",
    name: "Basico",
    price: "Q1,500/mes",
    description: "Para equipos comerciales que necesitan visibilidad por zona.",
    badge: "Entrada B2B",
    cta: "Solicitar demo",
    featured: false,
    benefits: [
      "Inteligencia Comercial por zona",
      "Productos mas vendidos",
      "Tiendas activas por sector",
      "Resumen mensual de consumo"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    price: "Q3,500/mes",
    description: "Para proveedores que quieren planificar rutas, reposicion y expansion.",
    badge: "Mas completo",
    cta: "Ver reportes",
    featured: true,
    benefits: [
      "Mapas de calor por movimiento",
      "Tendencias semanales",
      "Ranking por categoria y zona",
      "Alertas de demanda",
      "Exportacion de datos"
    ]
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Cotizar",
    description: "Para empresas con multiples marcas, regiones y necesidades de analitica avanzada.",
    badge: "A la medida",
    cta: "Solicitar demo",
    featured: false,
    benefits: [
      "Insights ejecutivos personalizados",
      "Segmentacion por territorio",
      "Soporte para multiples equipos",
      "Exportacion avanzada de datos",
      "Acompanamiento comercial"
    ]
  }
];

export const supplierPlanHighlights = [
  "Decisiones por zona, no por intuicion",
  "Demanda visible por producto",
  "Informacion lista para equipos comerciales"
];
