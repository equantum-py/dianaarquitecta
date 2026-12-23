export const steps = [
  "Forma",
  "Medidas",
  "Puertas",
  "Encimera",
  "Superiores",
  "Detalles",
  "Resumen",
];
export const shapes = [
  "Lineal",
  "En L",
  "En U",
  "Paralela",
  "Con península",
  "Con isla",
  "Todavía no lo sé",
];
export const colors: Record<string, string> = {
  Blanco: "#fcfaf5",
  Beige: "#d8cbb8",
  "Verde salvia": "#a3ad94",
  "Azul oscuro": "#334556",
  Gris: "#979792",
  "Madera natural": "#cc9d6c",
};
export const stone: Record<string, string> = {
  Blanco: "#fffcf7",
  Arena: "#d9c5ab",
  Gris: "#99958e",
  Negro: "#393735",
};
export const advice = "Necesito asesoramiento";
export const fields = {
  material: ["Melamina", "Laminado", "MDF laqueado", "Madera natural", advice],
  color: Object.keys(colors),
  opening: ["Tiradores", "Gola", "Uñero", "Push"],
  top: [
    "Granito",
    "Cuarzo",
    "Porcelánico",
    "Laminado",
    "Otros materiales",
    advice,
  ],
  tone: Object.keys(stone),
  finish: ["Mate", "Pulido", "Texturado"],
  upper: ["Sin muebles superiores", "Altura estándar", "Hasta el techo"],
};
export const storage = [
  "Columnas de almacenamiento",
  "Espacios para electrodomésticos integrados",
];
export const extras = [
  "Iluminación LED",
  "Fregadero",
  "Grifería",
  "Organizadores de cajones",
  "Revestimientos",
  "Electrodomésticos",
  "Retiro de cocina existente",
  "Remodelación de instalaciones eléctricas",
  "Remodelación de instalaciones sanitarias",
];
export const initial = {
  shape: 1,
  size: [360, 300, 260],
  unknown: false,
  material: "Melamina",
  color: "Verde salvia",
  opening: "Gola",
  top: "Cuarzo",
  tone: "Blanco",
  finish: "Mate",
  upper: fields.upper[1],
  options: [] as string[],
};
export type Kitchen = typeof initial;
export function limits(shape: number) {
  return [
    [180, 120, 210],
    [180, 180, 210],
    [240, 180, 210],
    [180, 210, 210],
    [240, 240, 210],
    [300, 300, 210],
    [120, 120, 210],
  ][shape];
}
export const max = [800, 800, 400];
export function valid(k: Kitchen) {
  return (
    k.unknown ||
    k.size.every(
      (v, i) => Number.isInteger(v) && v >= limits(k.shape)[i] && v <= max[i],
    )
  );
}
export function summary(k: Kitchen) {
  return [
    shapes[k.shape],
    k.unknown ? "Por confirmar" : k.size.join(" × ") + " cm",
    [k.material, k.color, k.opening].join(" · "),
    [k.top, k.tone, k.finish].join(" · "),
    [k.upper, ...storage.filter((a) => k.options.includes(a))].join(" · "),
    extras.filter((a) => k.options.includes(a)).join(" · ") || "Sin extras",
  ];
}
