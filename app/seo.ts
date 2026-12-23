import type { Metadata } from "next";
export const origin = "https://dianaarquitecta.vercel.app";
export const routes = {
  "/": [
    "Inicio",
    "Diana Arquitecta | Arquitectura e interiorismo",
    "Conocé el estudio de Diana Arquitecta, explorá referencias de arquitectura y diseñá tu cocina con el configurador interactivo.",
  ],
  "/sobre-mi": [
    "Estudio",
    "Estudio | Diana Arquitecta",
    "Conocé el enfoque del estudio de Diana Arquitecta en el diseño de espacios, la luz y los materiales.",
  ],
  "/servicios": [
    "Servicios",
    "Servicios | Diana Arquitecta",
    "Explorá las áreas de trabajo propuestas en arquitectura, interiores, cocinas y remodelaciones.",
  ],
  "/proyectos": [
    "Proyectos",
    "Inspiración arquitectónica | Diana Arquitecta",
    "Referencias visuales de arquitectura contemporánea, fachadas y espacios interiores.",
  ],
  "/contacto": [
    "Contacto",
    "Contacto | Diana Arquitecta",
    "Consultá la disponibilidad de los canales de contacto y asesoramiento de Diana Arquitecta.",
  ],
  "/configurador": [
    "Diseñá tu cocina",
    "Configurador de cocinas | Diana Arquitecta",
    "Elegí medidas, distribución y acabados, visualizá tu cocina en 2D y obtené una estimación de demostración en guaraníes.",
  ],
} as const;
export function seo(path: keyof typeof routes): Metadata {
  const [, title, description] = routes[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Diana Arquitecta",
      locale: "es_PY",
      type: "website",
      images: [
        {
          url:
            path === "/configurador"
              ? "/images/configurador.png"
              : "/images/fachada.jpg",
          alt:
            path === "/configurador"
              ? "Configurador de cocinas"
              : "Fachada contemporánea ilustrativa",
        },
      ],
    },
  };
}
