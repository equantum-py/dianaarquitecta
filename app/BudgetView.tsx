import { money, type Budget } from "./budget";

function range({ min, max }: NonNullable<Budget["total"]>) {
  return money(min) + " – " + money(max);
}
export function Indicator({
  budget,
  className,
}: {
  budget: Budget;
  className: string;
}) {
  const { total, pending } = budget;
  return (
    <div className={"budget " + className} role="status" aria-atomic="true">
      <span>
        {pending.length ? "Estimación parcial" : "Inversión estimada"} ·
        Demostración
      </span>
      <strong>
        {total ? range(total) : "Requiere evaluación profesional"}
      </strong>
    </div>
  );
}

const quantities = new Intl.NumberFormat("es-PY", { maximumFractionDigits: 3 });
export function Breakdown({ budget }: { budget: Budget }) {
  const { items, total, pending } = budget;
  return (
    <div className="breakdown">
      <p className="notice">
        Presupuesto orientativo de demostración. Los valores están sujetos a
        confirmación de medidas, materiales, condiciones del espacio y
        evaluación profesional.
      </p>
      {pending.length > 0 && (
        <div className="pending">
          <h2>Por confirmar · fuera del cálculo</h2>
          <ul>
            {pending.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      )}
      {total && (
        <>
          <h2>Conceptos incluidos</h2>
          {items.map((item) => (
            <div className="cost" key={item.label}>
              <div>
                {item.label}
                <small>
                  {quantities.format(item.quantity)}{" "}
                  {item.unit === "unidad" && item.quantity > 1
                    ? "unidades"
                    : item.unit}
                </small>
              </div>
              <span>{range(item)}</span>
            </div>
          ))}
          <div className="cost sum">
            <strong>
              {pending.length ? "Subtotal parcial" : "Inversión total"}
            </strong>
            <span>{range(total)}</span>
          </div>
        </>
      )}
      <h2>Tu cocina personalizada</h2>
      <p>Revisá tus elecciones. Tocá cada sección para editarla.</p>
    </div>
  );
}
