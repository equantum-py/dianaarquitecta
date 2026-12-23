import type { Budget } from "./budget";
import { quantity, range } from "./quote";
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

export function Breakdown({ budget }: { budget: Budget }) {
  const { items, total, pending } = budget;
  return (
    <div className="breakdown">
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
                <small>{quantity(item)}</small>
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
    </div>
  );
}
