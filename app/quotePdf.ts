import { jsPDF } from "jspdf";
import {
  clarification,
  notice,
  quantity,
  range,
  selections,
  terms,
  type Quote,
} from "./quote";

async function font(weight: number) {
  const response = await fetch("/fonts/Manrope-" + weight + ".ttf");
  if (!response.ok) throw Error("Fuente no disponible");
  const bytes = new Uint8Array(await response.arrayBuffer());
  let data = "";
  for (let n = 0; n < bytes.length; n += 8192)
    data += String.fromCharCode(...bytes.subarray(n, n + 8192));
  return btoa(data);
}

export async function download(q: Quote, image: string) {
  const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const fonts = await Promise.all([font(400), font(600)]);
  fonts.forEach((data, i) => {
    const file = "Manrope" + i + ".ttf";
    doc.addFileToVFS(file, data);
    doc.addFont(file, "Manrope", i ? "bold" : "normal");
  });
  doc.setProperties({ title: "Diana Arquitecta · Presupuesto " + q.reference });
  const ink = "#171717",
    olive = "#626C55",
    paper = "#FAFAF8";
  const { budget } = q;
  const end = 553;
  function text(
    value: string,
    x: number,
    y: number,
    size = 11,
    bold = false,
    color = ink,
    right = false,
  ) {
    doc
      .setFont("Manrope", bold ? "bold" : "normal")
      .setFontSize(size)
      .setTextColor(color);
    doc.text(value, x, y, {
      align: right ? "right" : "left",
      lineHeightFactor: 1.35,
    });
  }
  function wrap(value: string, width: number, size = 11) {
    return doc
      .setFont("Manrope", "normal")
      .setFontSize(size)
      .splitTextToSize(value, width) as string[];
  }
  function rule(y: number) {
    doc.setDrawColor("#D4D6CF").line(42, y, end, y);
  }
  function header(title: string) {
    text("DIANA   /   ARQUITECTA", 42, 46, 13, true);
    text(q.reference + "    ·    " + q.date, end, 46, 10, false, olive, true);
    rule(62);
    text(title, 42, 100, 25, true);
  }
  function total(y: number) {
    doc.setFillColor(olive).rect(42, y, 511, 43, "F");
    text(
      budget.pending.length ? "Estimación parcial" : "Inversión estimada",
      54,
      y + 27,
      12,
      true,
      paper,
    );
    text(range(budget.total), 541, y + 27, 14, true, paper, true);
  }
  header("Tu cocina personalizada");
  doc.setFillColor("#F1F1ED").rect(42, 120, 511, 247, "F");
  doc.addImage(image, "JPEG", 105, 122, 385, 220);
  text("Vista orientativa en 2D", 297, 356, 9, false, olive);
  total(383);
  let y = 464;
  for (const row of selections(q)) {
    const lines = wrap(row.value, 334);
    text(row.label, 42, y, 10, true, olive);
    text(lines.join("\n"), 213, y);
    y += lines.length * 15 + 13;
    rule(y - 18);
  }
  function page(title: string) {
    doc.addPage();
    header(title);
    y = 135;
  }
  function reserve(height: number) {
    if (y + height > 743) page("Presupuesto · Continuación");
  }
  page("Desglose estimativo");
  if (budget.items.length) {
    text("Conceptos incluidos", 42, y, 11, true, olive);
    text("Cantidad", 333, y, 11, true, olive, true);
    text("Rango estimativo", end, y, 11, true, olive, true);
    y += 27;
    for (const item of budget.items) {
      const lines = wrap(item.label, 210, 10.5);
      const height = lines.length * 15 + 11;
      reserve(height);
      rule(y - 16);
      text(lines.join("\n"), 42, y, 10.5);
      text(quantity(item), 333, y, 10, false, ink, true);
      text(range(item), end, y, 10.5, true, ink, true);
      y += height;
    }
  }
  reserve(56);
  total(y - 7);
  y += 66;
  function block(title: string, body: string) {
    const lines = wrap(body, 506);
    reserve(45 + lines.length * 15);
    text(title, 42, y, 13, true, olive);
    y += 21;
    text(lines.join("\n"), 42, y);
    y += lines.length * 15 + 18;
  }
  if (budget.pending.length)
    block("Por confirmar · Fuera del cálculo", budget.pending.join(" · "));
  block(terms, q.services.join(" · ") || "Sin servicios adicionales");
  reserve(32);
  text(wrap(clarification, 500, 10).join("\n"), 42, y, 10);
  const count = doc.getNumberOfPages();
  for (let i = 1; i <= count; i++) {
    doc.setPage(i);
    rule(760);
    text(wrap(notice, 416, 10).join("\n"), 42, 780, 10, false, olive);
    text(i + " / " + count, end, 795, 10, true, ink, true);
  }
  doc.save("Diana-Arquitecta-Presupuesto-" + q.reference + ".pdf");
}
