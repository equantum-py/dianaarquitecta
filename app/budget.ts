import { type Kitchen, valid, storage, extras, fields } from "./model.ts";
import { prices, type Price, type Catalog } from "./prices.ts";

const number = new Intl.NumberFormat("es-PY", {
  maximumFractionDigits: 0,
  useGrouping: "always",
});
export const money = (value: number) => "Gs. " + number.format(value);
type Range = { min: number; max: number };
type Item = Range & {
  label: string;
  quantity: number;
  unit: Price["unit"];
  status: Price["status"];
};
export type Budget = { items: Item[]; pending: string[]; total: Range | null };
export type ConsultationDraft = {
  kitchen: Kitchen;
  budget: Budget;
  currency: "PYG";
};

export function estimate(k: Kitchen, c: Catalog = prices): Budget {
  const items: Item[] = [],
    pending: string[] = [];
  const selected = (v: string) => k.options.includes(v);
  function add(
    label: string,
    qty: number | null,
    price: Price | undefined,
    factor: number | null = 1,
  ) {
    if (qty === 0) return;
    if (
      !price ||
      price.status === "pendiente" ||
      !Number.isFinite(price.amount) ||
      price.amount <= 0 ||
      factor === null ||
      !(factor > 0) ||
      qty === null ||
      !Number.isFinite(qty) ||
      qty < 0
    ) {
      pending.push(label);
      return;
    }
    const amount = qty * price.amount * factor;
    items.push({
      label,
      quantity: qty,
      unit: price.unit,
      status: price.status,
      min: Math.round(amount * (1 - c.uncertainty.lower)),
      max: Math.round(amount * (1 + c.uncertainty.upper)),
    });
  }
  const column = selected(storage[0]) || selected(storage[1]);
  const [a, b, h] = k.size.map((n) => n / 100);
  const depth = 0.6;
  // La esquina ya está incluida en el tramo de la pared del fondo.
  const walls = [
    a,
    a + b - depth,
    a + 2 * (b - depth),
    2 * a,
    a + b - depth,
    a,
  ][k.shape];
  const measured =
    !k.unknown && k.size.length === 3 && valid(k) && walls !== undefined;
  const hasUpper = k.upper !== fields.upper[0];
  let led: number | null = null,
    cladding: number | null = null;
  if (!measured) {
    if (k.shape === 6) pending.push("Forma de la cocina");
    if (k.unknown || !valid(k)) pending.push("Medidas del ambiente");
    pending.push("Muebles inferiores, puertas, aperturas y mesada");
    if (hasUpper) pending.push("Muebles superiores");
    if (k.shape === 4 || k.shape === 5)
      pending.push(k.shape === 4 ? "Península" : "Isla");
  } else {
    const base = walls - (column ? depth : 0);
    const wallRun = base - (k.shape === 2 ? b - depth : k.shape === 3 ? a : 0);
    const extension = k.shape === 4 ? a * 0.49 : k.shape === 5 ? a * 0.46 : 0;
    const upperHeight = hasUpper
      ? (k.upper === fields.upper[2] ? h : Math.min(h, 2.25)) - 1.49
      : 0;
    const upperArea = wallRun * upperHeight;
    const columnArea = column
      ? depth * ((k.upper === fields.upper[2] ? h : Math.min(h, 2.25)) - 0.1)
      : 0;
    add("Muebles inferiores", base, c.base);
    if (extension)
      add(
        k.shape === 4 ? "Península · estructura" : "Isla · estructura",
        extension,
        c.base,
      );
    add("Muebles superiores", upperArea, c.upper);
    const length = base + extension;
    add(
      "Puertas y acabados",
      length * 0.78 + upperArea + columnArea,
      c.fronts[k.material],
      c.factors.color[k.color] ?? null,
    );
    add(
      "Mesada",
      length * depth,
      c.counters[k.top],
      c.factors.tone[k.tone] * c.factors.finish[k.finish],
    );
    const modules = (length: number) =>
      Math.ceil(Math.round(length * 10000) / 6000);
    add(
      "Aperturas",
      modules(length) + (hasUpper ? modules(wallRun) : 0) + (column ? 1 : 0),
      c.hardware[k.opening],
    );
    led = hasUpper ? wallRun : null;
    cladding = wallRun * 0.56;
  }
  if (column) add("Columna de almacenamiento", 1, c.column);
  if (selected(storage[1]))
    add("Adaptación para electrodomésticos", 1, c.integrated);
  for (const option of extras) {
    if (!selected(option)) continue;
    const quantity =
      option === "Iluminación LED"
        ? led
        : option === "Revestimientos"
          ? cladding
          : 1;
    add(option, quantity, c.extras[option]);
  }
  const total = items.length
    ? items.reduce(
        (sum, item) => ({ min: sum.min + item.min, max: sum.max + item.max }),
        { min: 0, max: 0 },
      )
    : null;
  return { items, pending, total };
}
