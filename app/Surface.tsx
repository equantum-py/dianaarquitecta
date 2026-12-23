// Muestras vectoriales propias. El patrón se comparte entre tarjetas y cocina.
const samples: Record<string, string> = {
  Melamina: "#d7cbb8",
  Laminado: "#b99774",
  "MDF laqueado": "#97a38b",
  "Madera natural": "#c79d71",
  Granito: "#99998e",
  Cuarzo: "#e4dfd6",
  Porcelánico: "#f8f7f2",
  Mate: "#bdb6ab",
  Pulido: "#bdb6ab",
  Texturado: "#bdb6ab",
};
export function Surface({
  id,
  material,
  color,
  finish,
}: {
  id: string;
  material: string;
  color?: string;
  finish?: string;
}) {
  const speckled =
    material === "Granito" ||
    material === "Cuarzo" ||
    material === "Texturado" ||
    finish === "Texturado";
  return (
    <pattern id={id} width="96" height="64" patternUnits="userSpaceOnUse">
      <rect
        width="96"
        height="64"
        fill={color || samples[material] || "#eae7df"}
      />
      {material === "Porcelánico" && (
        <path
          d="M0 41L21 35 28 27 52 24 69 9 96 4M28 27L20 19 0 16M52 24L63 22 79 10"
          fill="none"
          stroke="#877f71"
          strokeWidth="1.4"
          opacity=".52"
        />
      )}
      {["Madera natural", "Laminado", "Melamina"].includes(material) && (
        <g
          opacity={material === "Melamina" ? 0.1 : 0.33}
          transform={
            material === "Laminado"
              ? "rotate(90 32 32) scale(1 1.5) translate(0 -22)"
              : undefined
          }
        >
          {Array.from({ length: 24 }, (_, i) => (
            <path
              key={i}
              d={`M${i * 4} 0q${(Math.sin(i) * 6).toFixed(5)} 18 0 32t0 32`}
              fill="none"
              stroke={i % 3 ? "#694322" : "white"}
              strokeWidth={i % 4 === 0 ? 2 : 0.8}
            />
          ))}
        </g>
      )}
      {speckled &&
        Array.from({ length: 180 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 37.3) % 96}
            cy={(i * i * 17.1) % 64}
            r={((i % 4) + 1) * (material === "Granito" ? 0.57 : 0.29)}
            opacity={finish === "Texturado" ? ".75" : ".48"}
            fill={i % 2 ? "white" : "#494638"}
          />
        ))}
      {(material === "Pulido" ||
        finish === "Pulido" ||
        material === "MDF laqueado") && (
        <path
          d="M10 64L50 0h21L31 64M36 64L76 0h5L41 64"
          fill="white"
          opacity=".29"
        />
      )}
    </pattern>
  );
}
export function Sample({ name, color }: { name: string; color?: string }) {
  const id = "sample-" + name.replaceAll(" ", "-");
  return (
    <svg className="sample" aria-hidden="true">
      <defs>
        <Surface id={id} material={name} color={color} />
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
