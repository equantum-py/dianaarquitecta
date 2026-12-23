"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
const references = [
  {
    src: "paisaje",
    title: "Volumen y paisaje",
    alt: "Casa de madera y metal junto a un árbol en el jardín",
  },
  {
    src: "estructura",
    title: "Vidrio y estructura",
    alt: "Corredor interior con divisiones de vidrio y perfiles negros",
  },
];
export default function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  const [active, set] = useState(0);
  function slide(delta: number) {
    const el = track.current;
    if (el)
      el.scrollTo({
        left: (active + delta) * (el.scrollWidth - el.clientWidth),
      });
  }
  return (
    <>
      <div
        className="grid gallery"
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          set(el.scrollLeft > (el.scrollWidth - el.clientWidth) / 2 ? 1 : 0);
        }}
      >
        {references.map((item, i) => (
          <figure key={item.src}>
            <div className="photo">
              <Image
                src={"/images/" + item.src + ".jpg"}
                alt={item.alt}
                fill
                sizes={
                  i === 0
                    ? "(max-width: 700px) 90vw, 62vw"
                    : "(max-width: 700px) 90vw, 32vw"
                }
              />
            </div>
            <figcaption className="caption">
              0{i + 1}
              <h3>{item.title}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="galleryFooter">
        <p className="note">
          Imágenes ilustrativas. No corresponden a obras del estudio.
        </p>
        <div className="controls">
          <button
            aria-label="Referencia anterior"
            disabled={!active}
            onClick={() => slide(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Referencia siguiente"
            disabled={!!active}
            onClick={() => slide(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </>
  );
}
