import {
  colors,
  stone,
  initial,
  limits,
  max,
  storage,
  type Kitchen,
} from "./model";
type Point = [number, number, number];
const p = ([x, y, z]: Point) => [x - y, (x + y) * 0.42 - z];
const points = (...a: Point[]) => a.map((v) => p(v).join(",")).join(" ");
function box(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  c: string,
) {
  const t = z + h;
  return (
    <g
      stroke="#332714"
      strokeOpacity=".32"
      strokeWidth=".85"
      strokeLinejoin="round"
    >
      <polygon
        points={points(
          [x, y + d, z],
          [x + w, y + d, z],
          [x + w, y + d, t],
          [x, y + d, t],
        )}
        fill={c}
      />
      <polygon
        points={points(
          [x + w, y, z],
          [x + w, y + d, z],
          [x + w, y + d, t],
          [x + w, y, t],
        )}
        fill={c}
      />
      <polygon
        points={points(
          [x + w, y, z],
          [x + w, y + d, z],
          [x + w, y + d, t],
          [x + w, y, t],
        )}
        fill="#231905"
        opacity=".17"
      />
      <polygon
        points={points(
          [x, y, t],
          [x + w, y, t],
          [x + w, y + d, t],
          [x, y + d, t],
        )}
        fill={c}
      />
    </g>
  );
}
export default function Preview({ k }: { k: Kitchen }) {
  const s = k.shape;
  const [a, b, h] = (k.unknown ? initial.size : k.size).map((n, i) =>
    Math.min(max[i], Math.max(n, limits(s)[i])),
  );
  const left = [1, 2, 4].includes(s);
  const c = k.color === "Madera natural" ? "url(#oak)" : colors[k.color];
  const tall = k.options.includes(storage[0]),
    integrated = k.options.includes(storage[1]);
  function run(
    x: number,
    y: number,
    length: number,
    side = false,
    wall = false,
  ) {
    const n = Math.max(1, Math.round(length / 57)),
      u = length / n;
    return Array.from({ length: n }, (_, i) => {
      const unit = (
        z: number,
        height: number,
        fill: string,
        depth = 60,
        inset = 0,
        gap = 0.6,
      ) =>
        side
          ? box(x, y + i * u + gap, z, depth - inset, u - gap * 2, height, fill)
          : box(
              x + i * u + gap,
              y,
              z,
              u - gap * 2,
              depth - inset,
              height,
              fill,
            );
      const column = wall && !side && i === n - 1 && (tall || integrated);
      const top = k.upper === "Hasta el techo" ? h : Math.min(h, 225);
      const sink = wall && !side && i === Math.floor((n - 1) / 2) && !column;
      const hob =
        wall &&
        (left
          ? side && i === Math.floor(n / 2)
          : !side && i === 0 && !sink && !column);
      const [fx, fy] = p([x + (i + 0.5) * u, y + 14, 94]);
      return (
        <g key={i}>
          {unit(0, 10, "#514e43", 56, 0, 0)}
          {unit(10, column ? top - 10 : 77, c)}
          {column ? (
            <>
              {unit(133, top - 133, c)}
              {integrated && unit(74, 50, "#343432", 61)}
            </>
          ) : (
            <>
              {k.opening !== "Push" &&
                unit(
                  k.opening === "Tiradores" ? 76 : 84,
                  3,
                  "#464337",
                  61,
                  0,
                  k.opening === "Gola" ? 0 : u * 0.27,
                )}
              {unit(87, 6, stone[k.tone], 63, 0, 0)}
              {sink && (
                <>
                  {box(x + i * u + 7, y + 12, 93, u - 14, 39, 1, "#696b66")}
                  <path
                    d={`M${fx} ${fy}v-21q0 -17 -14 -10q-7 3 -7 12`}
                    fill="none"
                    stroke="#353735"
                    strokeWidth="4"
                  />
                </>
              )}
              {hob && (
                <>
                  {unit(93, 2, "#30312e", 54, 0, 5)}
                  {unit(21, 53, "#343533", 61, 0, 3)}
                  {unit(62, 3, "#aaa69a", 63, 0, 6)}
                </>
              )}
              {wall && k.upper !== "Sin muebles superiores" && (
                <>
                  {unit(149, top - 149, "url(#oak)", 35)}
                  {k.options.includes("Iluminación LED") &&
                    unit(146, 3, "#fff1ae", 34)}
                </>
              )}
            </>
          )}
        </g>
      );
    });
  }
  const floor = points([0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0]);
  return (
    <svg
      className="drawing"
      role="img"
      aria-label="Vista ilustrativa de la cocina"
      viewBox={`${-b - 35} ${-h - 16} ${a + b + 70} ${h + (a + b) * 0.42 + 85}`}
    >
      <defs>
        <pattern id="oak" width="13" height="80" patternUnits="userSpaceOnUse">
          <rect width="13" height="80" fill="#d8b68e" />
          <path
            d="M1 0v80M5 0q3 45 0 80M10 0v80"
            stroke="#986d44"
            opacity=".25"
          />
        </pattern>
      </defs>
      <polygon points={floor} fill="#e6ded0" stroke="#cabfac" strokeWidth="2" />
      {Array.from({ length: Math.floor(a / 30) }, (_, i) => (
        <polyline
          key={i}
          points={points([30 * i, 0, 0], [30 * i, b, 0])}
          stroke="#d6cdbe"
        />
      ))}
      {box(0, 0, 0, a, 4, h, "#f8f5ee")}
      {box(0, 0, 0, 4, b, h, "#fffdf7")}
      {s !== 6 && (
        <>
          {left && box(0, 0, 0, 60, 60, 93, stone[k.tone])}
          {left &&
            k.upper !== "Sin muebles superiores" &&
            box(
              0,
              0,
              149,
              60,
              60,
              (k.upper === "Hasta el techo" ? h : Math.min(h, 225)) - 149,
              "url(#oak)",
            )}
          {run(left ? 60 : 0, 0, a - (left ? 60 : 0), false, true)}
          {left && run(0, 60, b - 60, true, true)}
          {s === 2 && run(a - 60, 63, b - 63, true)}
          {s === 3 && run(0, b - 60, a)}
          {s === 4 && run(60, b - 60, a * 0.49)}
          {s === 5 && run(a * 0.27, b * 0.56, a * 0.46)}
        </>
      )}
      {!k.unknown &&
        [a, b].map((v, i) => (
          <g
            key={i}
            transform={`translate(${i ? a + 14 : -b - 14} ${0.42 * (i ? a : b) + 14}) rotate(${i ? 157.22 : 22.78})`}
          >
            <path
              fill="none"
              d={`M0 -5v10m0 -5h${v * 1.084}v-5v10`}
              stroke="#817c70"
            />
            <text
              transform={`translate(${v * 0.542} ${i ? -10 : 21}) rotate(${i ? 180 : 0})`}
              textAnchor="middle"
              fontSize={Math.max(11, (a + b) / 43)}
              fill="#625f56"
            >
              {v} cm
            </text>
          </g>
        ))}
    </svg>
  );
}
