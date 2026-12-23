import { useRef, useState } from "react";
import Image from "next/image";
import {
  Box,
  ChevronRight,
  Download,
  FileText,
  Images,
  Layers,
  MessagesSquare,
  PenTool,
  Pencil,
  RotateCcw,
  Scan,
  X,
} from "lucide-react";
import { Breakdown, Indicator } from "./BudgetView";
import Preview from "./Preview";
import {
  clarification,
  notice,
  selections,
  services,
  terms,
  type Proposal,
  type Quote,
} from "./quote";
import "./final.css";

const icons = [Scan, Box, Images, PenTool, MessagesSquare, Layers];
async function snapshot() {
  const svg = document
    .querySelector<SVGSVGElement>(".final .drawing")!
    .cloneNode(true) as SVGSVGElement;
  svg.setAttribute("width", "1400");
  svg.setAttribute("height", "800");
  const img = new window.Image();
  img.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#F1F1ED";
  ctx.fillRect(0, 0, 1400, 800);
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL("image/jpeg", 0.94);
}
function Requested({ quote }: { quote: Quote }) {
  return (
    <div className="requested">
      <h2>{terms}</h2>
      <p>{quote.services.join(" · ") || "Sin servicios adicionales"}</p>
      <p>{clarification}</p>
    </div>
  );
}
function Form({ quote }: { quote: Quote }) {
  const [contact, update] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    comments: "",
  });
  const draft: Proposal = { ...quote, contact };
  const fields = [
    ["name", "Nombre y apellido", "text", "name"],
    ["phone", "Teléfono o WhatsApp", "tel", "tel"],
    ["email", "Correo electrónico", "email", "email"],
    ["city", "Ciudad", "text", "address-level2"],
  ] as const;
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <p>
        Tu configuración y el presupuesto {draft.reference} quedan asociados a
        esta propuesta.
      </p>
      <div className="inputs">
        {fields.map(([key, label, type, auto]) => (
          <label key={key}>
            {label}
            <input
              required
              type={type}
              autoComplete={auto}
              value={draft.contact[key]}
              maxLength={type === "tel" ? 24 : 120}
              pattern={
                type === "tel"
                  ? "(?=(?:[^0-9]*[0-9]){7,15}[^0-9]*$)[+0-9 \\(\\)\\-]+"
                  : type === "text"
                    ? ".*\\S.*"
                    : undefined
              }
              title={type === "tel" ? "Ingresá de 7 a 15 dígitos" : label}
              onChange={(e) => update({ ...contact, [key]: e.target.value })}
              onBlur={(e) =>
                e.target.setAttribute(
                  "aria-invalid",
                  String(!e.target.validity.valid),
                )
              }
              onInput={(e) => e.currentTarget.removeAttribute("aria-invalid")}
            />
            <small className="validation">
              {type === "tel"
                ? "Ingresá de 7 a 15 dígitos."
                : type === "email"
                  ? "Ingresá un correo válido."
                  : "Completá este campo."}
            </small>
          </label>
        ))}
      </div>
      <label>
        Comentarios adicionales
        <textarea
          rows={3}
          maxLength={1500}
          value={contact.comments}
          onChange={(e) => update({ ...contact, comments: e.target.value })}
        />
      </label>
      <Requested quote={draft} />
      <p className="notice">
        El envío todavía no está habilitado. Tus datos de contacto no se guardan
        ni se envían. Podés descargar el PDF sin completar este formulario.
      </p>
      <button disabled className="primary">
        Enviar solicitud
      </button>
    </form>
  );
}

type Props = {
  quote: Quote;
  move: (i: number) => void;
  select: (services: string[]) => void;
  reset: () => void;
};
export default function Final({ quote: q, move, select, reset }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, show] = useState<"preview" | "form" | null>(null);
  const [photo, setPhoto] = useState("");
  const [loading, busy] = useState(false);
  const [error, fail] = useState(false);
  async function documentAction(preview: boolean) {
    busy(true);
    fail(false);
    try {
      const src = await snapshot();
      if (preview) {
        setPhoto(src);
        show("preview");
        dialog.current?.showModal();
      } else await (await import("./quotePdf")).download(q, src);
    } catch {
      fail(true);
    } finally {
      busy(false);
    }
  }
  const download = (
    <button
      className="outline"
      disabled={loading}
      onClick={() => documentAction(false)}
    >
      <Download size={18} />
      Descargar presupuesto PDF
    </button>
  );
  const message = error && (
    <p role="alert">No se pudo preparar el documento. Volvé a intentarlo.</p>
  );
  const rows = selections(q);
  const ref = (
    <div className="reference">
      {q.reference} · {q.date}
    </div>
  );
  return (
    <main className="final wrap">
      <div className="finalHead">
        <h1>Tu cocina personalizada</h1>
        {ref}
      </div>
      <div className="finalVisual">
        <Preview k={q.kitchen} />
        <p>
          Vista orientativa en 2D · {rows[0].value} · {rows[1].value}
        </p>
      </div>
      <div className="report">
        <Indicator budget={q.budget} className="result" />
        <p className="notice">{notice}</p>
        <details open={q.budget.pending.length > 0}>
          <summary>Desglose del presupuesto</summary>
          <Breakdown budget={q.budget} />
        </details>
        <h2>Tu configuración</h2>
        {rows.map(({ label, value }, i) => (
          <button className="row" key={label} onClick={() => move(i)}>
            <div>
              <strong>{label}</strong>
              {value}
            </div>
            <ChevronRight size={16} />
          </button>
        ))}
        <button className="edit" onClick={() => move(0)}>
          <Pencil size={16} />
          Editar mi cocina
        </button>
        <h2>¿Querés llevar tu cocina al siguiente nivel?</h2>
        <details className="options">
          <summary>
            Seleccionar servicios adicionales ({q.services.length})
          </summary>
          <p>{clarification}</p>
          {services.map(([name, desc], i) => {
            const Icon = icons[i];
            return (
              <label key={name}>
                <Icon size={21} />
                <span>
                  <strong>{name}</strong>
                  {desc}
                  <small>Cotización personalizada</small>
                </span>
                <input
                  type="checkbox"
                  checked={q.services.includes(name)}
                  onChange={(e) =>
                    select(
                      e.target.checked
                        ? [...q.services, name]
                        : q.services.filter((v) => v !== name),
                    )
                  }
                />
              </label>
            );
          })}
        </details>
        {q.services.length > 0 && (
          <p className="selected">
            Pendientes de cotización · {q.services.join(" · ")}
          </p>
        )}
      </div>
      <div className="actions">
        <button
          className="primary"
          disabled={loading}
          onClick={() => documentAction(true)}
        >
          <FileText size={18} />
          Ver presupuesto
        </button>
        {download}
        <button
          className="professional"
          onClick={() => {
            fail(false);
            show("form");
            dialog.current?.showModal();
          }}
        >
          Solicitar propuesta profesional
          <ChevronRight size={18} />
        </button>
        <button onClick={reset}>
          <RotateCcw size={16} />
          Comenzar un nuevo diseño
        </button>
        {!mode && message}
      </div>
      <dialog
        ref={dialog}
        aria-label={
          mode === "preview"
            ? "Vista previa del presupuesto"
            : "Solicitud de propuesta profesional"
        }
        onClose={() => {
          show(null);
          fail(false);
        }}
      >
        <div className="dialogBar">
          <strong>Diana Arquitecta</strong>
          <button aria-label="Cerrar" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div className="sheet">
          {mode === "preview" ? (
            <>
              {ref}
              <h2>Tu cocina personalizada</h2>
              <Image
                unoptimized
                width={1400}
                height={800}
                src={photo}
                alt="Vista orientativa en 2D"
              />
              <Indicator budget={q.budget} className="result" />
              <p className="notice">{notice}</p>
              {rows.map((row) => (
                <div className="entry" key={row.label}>
                  <strong>{row.label}</strong>
                  {row.value}
                </div>
              ))}
              <Breakdown budget={q.budget} />
              <Requested quote={q} />
              {message}
              {download}
            </>
          ) : mode === "form" ? (
            <>
              <h2>Solicitar propuesta profesional</h2>
              <Form quote={q} />
            </>
          ) : null}
        </div>
      </dialog>
    </main>
  );
}
