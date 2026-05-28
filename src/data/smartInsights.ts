import type { SmartInsight } from "../types";

export const smartInsights: SmartInsight[] = [
  {
    id: "ins-001",
    title: "Zona 1 tiene alta demanda de bebidas frias.",
    detail: "Prioriza Coca Cola retornable, Agua Salvavidas y Tampico antes del mediodia.",
    type: "demand",
    confidence: 92
  },
  {
    id: "ins-002",
    title: "Existe oportunidad comercial cerca del Mercado Central.",
    detail: "Despensa El Mercado y tiendas cercanas muestran alta rotacion de snacks.",
    type: "opportunity",
    confidence: 88
  },
  {
    id: "ins-003",
    title: "3 tiendas necesitan reabastecimiento urgente.",
    detail: "Agua Salvavidas, Raptor y Ranchitas estan bajo el minimo recomendado.",
    type: "stock",
    confidence: 95
  },
  {
    id: "ins-004",
    title: "Tortrix presenta crecimiento comercial del 18%.",
    detail: "La rotacion subio en Sexta Avenida, Parque Central y La Merced.",
    type: "growth",
    confidence: 86
  },
  {
    id: "ins-005",
    title: "Raptor aumento demanda esta semana.",
    detail: "Conviene probar surtido en Avenida Elena y El Calvario.",
    type: "demand",
    confidence: 81
  },
  {
    id: "ins-006",
    title: "Las tiendas cercanas a Avenida Elena muestran mayor rotacion.",
    detail: "Ruta sugerida para Coca Cola retornable, Senorial y Ducales.",
    type: "route",
    confidence: 89
  }
];
