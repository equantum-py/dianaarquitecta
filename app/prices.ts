type Unit = "m" | "m²" | "unidad" | "servicio" | "conjunto";
export type Price = { unit: Unit } & (
  | { status: "demostrativo" | "confirmado"; amount: number }
  | { status: "pendiente"; amount: null }
);
const demo = (amount: number, unit: Unit): Price => ({
  amount,
  unit,
  status: "demostrativo",
});
const area = (amount: number) => demo(amount, "m²");
const each = (amount: number) => demo(amount, "unidad");
const service = (amount: number) => demo(amount, "servicio");

// Importes inventados exclusivamente para probar el configurador (PYG).
export const prices = {
  uncertainty: { lower: 0.15, upper: 0.25 },
  base: demo(920000, "m"),
  upper: area(870000),
  column: each(1450000),
  integrated: each(260000),
  fronts: {
    Melamina: area(310000),
    Laminado: area(430000),
    "MDF laqueado": area(650000),
    "Madera natural": area(930000),
  },
  counters: {
    Granito: area(760000),
    Cuarzo: area(1150000),
    Porcelánico: area(1390000),
    Laminado: area(390000),
  },
  hardware: {
    Tiradores: each(39000),
    Gola: each(66000),
    Uñero: each(51000),
    Push: each(85000),
  },
  factors: {
    color: {
      Blanco: 1,
      Beige: 1.02,
      "Verde salvia": 1.06,
      "Azul oscuro": 1.09,
      Gris: 1.03,
      "Madera natural": 1.12,
    },
    tone: { Blanco: 1, Arena: 1.03, Gris: 1.05, Negro: 1.1 },
    finish: { Mate: 1, Pulido: 1.08, Texturado: 1.13 },
  },
  extras: {
    "Iluminación LED": demo(95000, "m"),
    Fregadero: each(490000),
    Grifería: each(330000),
    "Organizadores de cajones": each(135000),
    Revestimientos: area(230000),
    Electrodomésticos: demo(4400000, "conjunto"),
    "Retiro de cocina existente": service(660000),
    "Remodelación de instalaciones eléctricas": service(1190000),
    "Remodelación de instalaciones sanitarias": service(980000),
  },
};
export type Catalog = typeof prices;
