import type { LiveActivityEvent } from "../types";

export const liveActivityEvents: LiveActivityEvent[] = [
  {
    id: "evt-001",
    type: "sales",
    title: "Abarroteria Don Jose registro 12 movimientos hace 5 min",
    detail: "Coca Cola retornable y Tortrix lideran el ticket en Zona 1.",
    timestamp: "Hace 5 min"
  },
  {
    id: "evt-002",
    type: "stock",
    title: "Bajo stock detectado en Agua Salvavidas",
    detail: "Tienda La Sexta y Despensa El Mercado estan por debajo del minimo.",
    timestamp: "Hace 8 min"
  },
  {
    id: "evt-003",
    type: "opportunity",
    title: "Nueva oportunidad detectada en Mercado Central",
    detail: "Tiendas sin Coca Cola retornable muestran movimiento potencial alto.",
    timestamp: "Hace 12 min"
  },
  {
    id: "evt-004",
    type: "growth",
    title: "Tortrix aumento movimiento +18%",
    detail: "Mayor rotacion en Sexta Avenida y Parque Central.",
    timestamp: "Hace 18 min"
  },
  {
    id: "evt-005",
    type: "route",
    title: "Reposicion recomendada en Avenida Elena",
    detail: "Ruta sugerida para Raptor, Ranchitas y Senorial.",
    timestamp: "Hace 23 min"
  },
  {
    id: "evt-006",
    type: "rotation",
    title: "Alta rotacion detectada en snacks",
    detail: "Tortrix, Ranchitas y Senorial superan el promedio semanal.",
    timestamp: "Hace 31 min"
  }
];
