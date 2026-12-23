import test from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  shapes,
  storage,
  fields,
  extras,
  advice,
} from "../app/model.ts";
import { estimate, money } from "../app/budget.ts";
import { prices } from "../app/prices.ts";

const calc = (overrides = {}) => estimate({ ...initial, ...overrides });
const line = (result, name) => result.items.find((item) => item.label === name);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);
for (const [shape, base] of [3.6, 6, 8.4, 7.2, 6, 3.6].entries()) {
  test(
    shapes[shape] + ": esquinas, estructuras, superficies y suma de rangos",
    () => {
      const result = calc({ shape });
      const extension = shape === 4 ? 1.764 : shape === 5 ? 1.656 : 0;
      near(line(result, "Muebles inferiores").quantity, base);
      if (extension)
        near(
          line(
            result,
            shape === 4 ? "Península · estructura" : "Isla · estructura",
          ).quantity,
          extension,
        );
      near(line(result, "Mesada").quantity, (base + extension) * 0.6);
      const upper = [3.6, 6, 6, 3.6, 6, 3.6][shape] * 0.76;
      near(line(result, "Muebles superiores").quantity, upper);
      near(
        line(result, "Puertas y acabados").quantity,
        (base + extension) * 0.78 + upper,
      );
      assert.equal(result.items.length, extension ? 6 : 5);
      assert.deepEqual(result.pending, []);
      for (const key of ["min", "max"])
        assert.equal(
          result.total[key],
          result.items.reduce((s, x) => s + x[key], 0),
        );
      assert.ok(result.total.min > 0 && result.total.max > result.total.min);
    },
  );
}
test("Cambios de medidas, materiales, acabados y aperturas", () => {
  for (const patch of [
    { size: [420, 300, 260] },
    { size: [360, 340, 260] },
    { color: "Gris" },
    { material: "Laminado" },
    { opening: "Push" },
    { top: "Granito" },
    { tone: "Negro" },
    { finish: "Pulido" },
  ])
    assert.notEqual(calc(patch).total.min, calc().total.min);
});
test("Altura y luz bajo muebles", () => {
  const upper = fields.upper[2];
  near(line(calc({ upper }), "Muebles superiores").quantity, 6 * 1.11);
  assert.ok(
    calc({ upper, size: [360, 300, 300] }).total.min >
      calc({ upper }).total.min,
  );
  const none = calc({ upper: fields.upper[0], options: [extras[0]] });
  assert.equal(line(none, "Muebles superiores"), undefined);
  assert.ok(none.pending.includes(extras[0]));
});
test("Columna compartida y adaptación sin comprar equipos", () => {
  const result = calc({ options: storage });
  near(line(result, "Muebles inferiores").quantity, 5.4);
  near(line(result, "Mesada").quantity, 5.4 * 0.6);
  assert.equal(line(result, "Columna de almacenamiento").quantity, 1);
  assert.equal(line(result, "Electrodomésticos"), undefined);
});
test("Extras y servicios opcionales, sin duplicados", () => {
  const k = { ...initial, options: [...extras, ...extras] };
  const result = estimate(k);
  assert.equal(result.items.length, calc().items.length + extras.length);
  near(line(result, extras[0]).quantity, 6);
  near(line(result, "Revestimientos").quantity, 3.36);
  k.options = [];
  assert.deepEqual(estimate(k), calc());
});
test("Información incompleta o inválida sin ceros ficticios", () => {
  for (const patch of [
    { shape: 6 },
    { unknown: true },
    { size: [0, 300, 260] },
    { size: [360, 300, 260.3] },
  ]) {
    assert.equal(calc(patch).total, null);
    const partial = calc({ ...patch, options: ["Grifería"] });
    assert.equal(partial.items.length, 1);
    assert.ok(partial.pending.length);
  }
  assert.deepEqual(
    calc({ material: advice, top: "Otros materiales" }).pending,
    ["Puertas y acabados", "Mesada"],
  );
});
test("Precio pendiente y márgenes configurables", () => {
  const catalog = structuredClone(prices);
  catalog.base = { status: "pendiente", amount: null, unit: "m" };
  catalog.uncertainty = { lower: 0.1, upper: 0.2 };
  const result = estimate(initial, catalog);
  assert.deepEqual(result.pending, ["Muebles inferiores"]);
  const top = line(result, "Mesada");
  assert.equal(top.min, Math.round(3.6 * prices.counters.Cuarzo.amount * 0.9));
  assert.equal(top.max, Math.round(3.6 * prices.counters.Cuarzo.amount * 1.2));
});
test("Guaraníes enteros", () => {
  assert.equal(money(15000000), "Gs. 15.000.000");
  assert.equal(money(1234.8), "Gs. 1.235");
});
