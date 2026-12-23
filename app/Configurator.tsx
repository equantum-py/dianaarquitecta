"use client";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Check,
  HelpCircle,
  Maximize2,
  Minimize2,
  Box,
} from "lucide-react";
import { Sample } from "./Surface";
import { estimate } from "./budget";
import { newProject, services, type Project } from "./quote";
import Final from "./Final";
import { Indicator } from "./BudgetView";
import Brand from "./Brand";
import Preview from "./Preview";
import {
  advice,
  steps,
  shapes,
  fields,
  storage,
  extras,
  colors,
  stone,
  initial,
  limits,
  max,
  valid,
  summary,
  type Kitchen,
} from "./model";
const key = "diana.kitchen.v1";
const paths = [
  "M5 20H45",
  "M7 34V8H45",
  "M7 34V8H43V34",
  "M5 9H45M5 31H45",
  "M7 34V8H44M7 31H31",
  "M5 8H45M15 28H35",
];
function Plan({ index }: { index: number }) {
  return index === 6 ? (
    <HelpCircle />
  ) : (
    <svg width="48" height="40" viewBox="0 0 50 40">
      {[10, 7].map((w) => (
        <path
          key={w}
          d={paths[index]}
          fill="none"
          stroke={w === 10 ? "currentColor" : "#ded8ca"}
          strokeLinecap="square"
          strokeWidth={w}
        />
      ))}
    </svg>
  );
}
export default function Configurator() {
  const [project, save] = useState<Project | null>(null);
  const [k, set] = useState(initial),
    [step, go] = useState(0),
    [big, zoom] = useState(false),
    [ready, start] = useState(false);
  useEffect(() => {
    const restore = () => {
      let current = newProject();
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (
          saved &&
          steps[saved.step] &&
          shapes[saved.k.shape] &&
          saved.k.size.length === 3 &&
          Array.isArray(saved.k.options)
        ) {
          const savedProject = saved.project;
          if (
            /^DA-[0-9A-F]{16}$/.test(savedProject?.reference) &&
            typeof savedProject.date === "string" &&
            Array.isArray(savedProject.services)
          ) {
            current = {
              reference: savedProject.reference,
              date: savedProject.date,
              services: services
                .map(([name]) => name)
                .filter((name) => savedProject.services.includes(name)),
            };
          }
          set(saved.k);
          go(saved.step);
        }
      } catch {}
      save(current);
      start(true);
    };
    restore();
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(key, JSON.stringify({ step, k, project }));
      } catch {}
  }, [ready, k, step, project]);
  const patch = (v: Partial<Kitchen>) => {
    set({ ...k, ...v });
    save(newProject(project?.services));
  };
  function reset() {
    if (
      confirm(
        "¿Borrar tu diseño y los servicios seleccionados para empezar de nuevo?",
      )
    ) {
      set(initial);
      save(newProject());
      move(0);
    }
  }
  const ok = valid(k);
  function move(i: number) {
    go(i);
    window.scrollTo(0, 0);
  }
  function group(
    field: keyof typeof fields,
    title: string,
    palette?: Record<string, string>,
  ) {
    const visual = field !== "opening" && field !== "upper";
    return (
      <fieldset>
        <legend>{title}</legend>
        <div className={visual ? "samples" : "flex flex-wrap gap-2"}>
          {fields[field].map((v) => (
            <button
              key={v}
              aria-pressed={k[field] === v}
              onClick={() => patch({ [field]: v })}
            >
              {visual &&
                (v === advice || v === "Otros materiales" ? (
                  <HelpCircle size={23} />
                ) : (
                  <Sample name={v} color={palette?.[v]} />
                ))}
              {visual && k[field] === v && (
                <b>
                  <Check size={13} />
                </b>
              )}
              {v}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }
  function checks(values: string[]) {
    return values.map((v) => (
      <label key={v}>
        <input
          type="checkbox"
          checked={k.options.includes(v)}
          onChange={(e) =>
            patch({
              options: e.target.checked
                ? [...k.options, v]
                : k.options.filter((o) => v !== o),
            })
          }
        />
        {v}
      </label>
    ));
  }
  const data = summary(k);
  const budget = estimate(k);
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between">
          <Brand className="logo" />
          <span className="hidden sm:block">Configurador de cocinas</span>
          <button onClick={reset}>
            <RotateCcw size={16} />
            Reiniciar
          </button>
        </div>
      </header>
      <nav className="wrap">
        {steps.map((v, i) => (
          <button
            key={v}
            className={i < step ? "done" : ""}
            aria-label={v}
            aria-current={i === step ? "step" : undefined}
            disabled={i > 1 && !ok}
            onClick={() => move(i)}
          >
            <b>{i < step ? <Check size={15} /> : i + 1}</b>
            <span>{v}</span>
          </button>
        ))}
        <progress aria-label="Progreso" value={step + 1} max={steps.length} />
      </nav>
      {step === 6 && project ? (
        <Final
          quote={{ ...project, kitchen: k, budget, currency: "PYG" }}
          move={move}
          reset={reset}
          select={(names) => save(newProject(names))}
        />
      ) : (
        <main className="wrap">
          <section>
            <div key={step} className="choices">
              <h1>
                {
                  [
                    "Elegí la forma de tu cocina",
                    "Medí tu espacio",
                    "Puertas y acabados",
                    "Mesada",
                    "Muebles superiores",
                    "Detalles y equipamiento",
                    "Tu presupuesto",
                  ][step]
                }
              </h1>
              {step === 1 && (
                <p>Ingresá las medidas de tu cocina en centímetros.</p>
              )}
              {(step === 2 || step === 3) && (
                <p>Muestras provisionales. Los tonos pueden variar.</p>
              )}
              {step === 4 && (
                <p>Elegí la altura y el espacio para guardar tus cosas.</p>
              )}
              {step === 5 && (
                <p>Marcá todo lo que querés incluir en tu cocina.</p>
              )}

              {step === 0 && (
                <>
                  <p>¿Qué distribución se adapta mejor a tu espacio?</p>
                  <div className="plans grid grid-cols-2 gap-3">
                    {shapes.map((v, i) => (
                      <button
                        key={v}
                        aria-pressed={k.shape === i}
                        onClick={() => patch({ shape: i })}
                      >
                        <Plan index={i} />
                        {v}
                        {k.shape === i && (
                          <b>
                            <Check size={14} />
                          </b>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <label>
                    <input
                      type="checkbox"
                      checked={k.unknown}
                      onChange={() => patch({ unknown: !k.unknown })}
                    />
                    Todavía no conozco las medidas
                  </label>
                  {!k.unknown &&
                    ["Largo", "Ancho", "Altura"].map((v, i) => {
                      const min = limits(k.shape)[i],
                        value = k.size[i];
                      const update = (n: number) =>
                        patch({
                          size: k.size.map((a, j) => (j === i ? n : a)),
                        });
                      return (
                        <fieldset className="measure" key={v}>
                          <legend>
                            {v}{" "}
                            <span>
                              {min} a {max[i]} cm
                            </span>
                          </legend>
                          <div className="flex gap-4">
                            <input
                              aria-label={v + " deslizante"}
                              type="range"
                              style={{
                                backgroundSize:
                                  Math.max(
                                    0,
                                    Math.min(
                                      100,
                                      (100 * (value - min)) / (max[i] - min),
                                    ),
                                  ) + "% 5px, 100% 5px",
                              }}
                              min={min}
                              max={max[i]}
                              value={value}
                              onChange={(e) => update(+e.target.value)}
                            />
                            <div className="numeric">
                              <input
                                inputMode="numeric"
                                aria-label={v}
                                type="number"
                                min={min}
                                max={max[i]}
                                value={value || ""}
                                onChange={(e) => update(+e.target.value)}
                              />{" "}
                              cm
                            </div>
                          </div>
                        </fieldset>
                      );
                    })}
                  {!ok && (
                    <p role="alert">
                      Ingresá centímetros enteros dentro de los rangos indicados
                      para esta distribución.
                    </p>
                  )}
                </>
              )}
              {step === 2 && (
                <>
                  {group("material", "Material")}
                  {group("color", "Color", colors)}
                  {group("opening", "Apertura")}
                </>
              )}
              {step === 3 && (
                <>
                  {group("top", "Material")}
                  {group("tone", "Color", stone)}
                  {group("finish", "Acabado")}
                </>
              )}
              {step === 4 && (
                <>
                  {group("upper", "Altura")}
                  {checks(storage)}
                </>
              )}
              {step === 5 && checks(extras)}
            </div>
            <footer>
              <Indicator className="mobileBudget" budget={budget} />
              {step > 0 && (
                <button onClick={() => move(step - 1)}>
                  <ArrowLeft size={18} />
                  Anterior
                </button>
              )}
              {step < 6 && (
                <button
                  className="next"
                  disabled={step === 1 && !ok}
                  onClick={() => move(step + 1)}
                >
                  {step === 5 ? "Ver mi cocina" : "Continuar"}
                  <ArrowRight size={19} />
                </button>
              )}
            </footer>
          </section>
          <aside className={big ? "big" : ""}>
            <div className="canvas">
              <div className="bar">
                <Box size={18} />
                Vista previa
                <button
                  aria-label={big ? "Reducir" : "Ampliar"}
                  onClick={() => zoom(!big)}
                >
                  {big ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                </button>
              </div>
              <Preview k={k} />
              {!k.unknown && ok && <div className="dimensions">{data[1]}</div>}
              <div className="caption">
                {k.shape === 6
                  ? "Distribución por definir"
                  : k.unknown || !ok || step === 0
                    ? "Medidas de referencia"
                    : "Vista orientativa"}
              </div>
            </div>
            <Indicator className="desktopBudget" budget={budget} />
            <div className="strip">
              {["Forma", "Medidas", "Puertas", "Mesada"].map((v, i) => (
                <button key={v} disabled={i > 1 && !ok} onClick={() => move(i)}>
                  <small>{v}</small>
                  <span>
                    {i === 2 && <i style={{ background: colors[k.color] }} />}
                    {[data[0], ok ? data[1] : "Revisar", k.color, k.top][i]}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </main>
      )}
    </>
  );
}
