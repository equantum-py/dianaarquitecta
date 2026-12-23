import { money, type Budget, type ConsultationDraft } from "./budget";
import { summary } from "./model";

export const services = [
  ["Plano de distribución 2D", "Ubicación y medidas de los muebles en planta."],
  [
    "Diseño 3D personalizado",
    "Estudio del volumen y la distribución de tu cocina.",
  ],
  ["Render fotorrealista", "Imagen del espacio con iluminación y materiales."],
  [
    "Plano técnico para fabricación",
    "Detalles y medidas para fabricar el mobiliario.",
  ],
  ["Asesoramiento profesional", "Revisión de tus decisiones con Diana."],
  [
    "Proyecto integral de cocina",
    "Desarrollo del diseño y la documentación técnica.",
  ],
] as const;
export type Project = { reference: string; date: string; services: string[] };
export type Quote = ConsultationDraft & Project;
export type Proposal = Quote & {
  contact: {
    name: string;
    phone: string;
    email: string;
    city: string;
    comments: string;
  };
};
export function newProject(selected: string[] = []): Project {
  return {
    reference:
      "DA-" +
      crypto.randomUUID().slice(0, 18).replaceAll("-", "").toUpperCase(),
    date: new Date().toLocaleDateString("es-PY"),
    services: selected,
  };
}
export const notice =
  "Presupuesto demostrativo y orientativo. Los valores definitivos están sujetos a validación profesional.";
export const terms = "Servicios solicitados · Pendientes de cotización";
export const clarification =
  "Los servicios profesionales se cotizan por separado. Esta selección no envía una solicitud ni genera planos, modelos o renders.";
export function range(value: Budget["total"]) {
  return value
    ? money(value.min) + " – " + money(value.max)
    : "Requiere evaluación profesional";
}
export function selections(q: Quote) {
  const values = summary(q.kitchen);
  return [
    "Distribución",
    "Largo × ancho × altura",
    "Puertas y apertura",
    "Mesada y acabado",
    "Muebles superiores",
    "Equipamiento y servicios",
  ].map((label, i) => ({ label, value: values[i] }));
}
const quantities = new Intl.NumberFormat("es-PY", { maximumFractionDigits: 3 });
export function quantity(item: Budget["items"][number]) {
  return (
    quantities.format(item.quantity) +
    " " +
    (item.unit === "unidad" && item.quantity > 1 ? "unidades" : item.unit)
  );
}
