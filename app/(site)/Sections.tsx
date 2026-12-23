import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowDown, Check } from "lucide-react";
import Gallery from "./Gallery";
export function KitchenLink({ simple = false, children = "Diseñá tu cocina" }) {
  return (
    <Link className={simple ? "simple" : "cta"} href="/configurador">
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
function Index({ number, children }: { number: string; children: string }) {
  return (
    <div className="index">
      <b>{number}</b>
      <i />
      {children}
    </div>
  );
}
export function Hero() {
  return (
    <section className="grid hero">
      <div className="intro">
        <Index number="01">Arquitectura e interiorismo</Index>
        <div>
          <h1>
            Arquitectura
            <br />
            que transforma
            <br />
            espacios<span>.</span>
          </h1>
          <p>
            Diseño y funcionalidad para crear espacios que respondan a tu manera
            de vivir.
          </p>
          <div className="flex actions">
            <KitchenLink />
            <Link href="/servicios" className="simple">
              Explorá nuestros servicios
              <ArrowDown size={17} />
            </Link>
          </div>
        </div>
        <div className="lower desktop">
          Fachada / Madera y piedra <span>Referencia ilustrativa</span>
        </div>
      </div>
      <div className="cover">
        <Image
          src="/images/fachada.jpg"
          alt="Fachada ilustrativa de madera, piedra y vidrio"
          fill
          sizes="(max-width:700px) 100vw, 55vw"
          preload
        />
      </div>
    </section>
  );
}
const services = [
  [
    "Diseño arquitectónico",
    "Organización de ambientes, orientación y relación con el entorno.",
  ],
  [
    "Diseño de interiores",
    "Distribución, iluminación y elección de materiales para cada ambiente.",
  ],
  [
    "Diseño de cocinas",
    "Ubicación de las zonas de trabajo, los muebles y los espacios de guardado.",
  ],
  ["Remodelaciones", "Adaptación de espacios existentes a nuevas necesidades."],
];
type Heading = { standalone?: boolean };
export function Studio({
  standalone = false,
  details = false,
}: Heading & { details?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section className="grid studio">
      <div className="study">
        <Image
          src="/images/estudio.jpg"
          fill
          sizes="(max-width:700px) 100vw, 47vw"
          alt="Interior ilustrativo con escalera de hormigón y paneles de madera"
          preload={standalone}
        />
      </div>
      <div className="copy">
        <Index number="02">Estudio y servicios</Index>
        <Title>{details ? "Servicios" : "Diana Arquitecta"}</Title>
        <p>
          {details
            ? "Áreas de trabajo propuestas, sujetas a confirmación con Diana."
            : "Cada proyecto empieza por entender cómo usás el espacio. Desde el primer plano hasta la elección de materiales, trabajo con la luz, la circulación y las proporciones para que cada ambiente responda a tus necesidades."}
        </p>
        <ol>
          {services.map(([name, description], i) => (
            <li className="service" key={name}>
              <small>0{i + 1}</small>
              <div>
                {name}
                {details && <p>{description}</p>}
              </div>
            </li>
          ))}
        </ol>
        {!details && (
          <div className="note">Presentación y servicios provisionales.</div>
        )}
      </div>
    </section>
  );
}
export function Projects({ standalone = false }: Heading) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section className="projects">
      <Index number="03">Proyectos</Index>
      <Title>Inspiración arquitectónica</Title>
      <Gallery />
    </section>
  );
}
export function Tool() {
  return (
    <section className="tool">
      <div className="grid">
        <div className="detail">
          <Index number="04">Configurador interactivo</Index>
          <h2>
            Diseñá tu cocina.
            <br />A tu manera.
          </h2>
          <p>
            Personalizá la distribución, las dimensiones, los materiales y los
            acabados de tu próxima cocina.
          </p>
          <ul className="features">
            {[
              "Distribución a medida",
              "Selección de materiales",
              "Vista dinámica en 2D",
              "Presupuesto estimativo",
            ].map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
          <KitchenLink>Empezar a diseñar</KitchenLink>
        </div>
        <Link
          href="/configurador"
          className="screen"
          aria-label="Abrir el configurador de cocinas"
        >
          <picture>
            <source media="(max-width: 700px)" srcSet="/images/cocina.png" />
            <Image
              src="/images/configurador.png"
              unoptimized
              width={1440}
              height={900}
              alt="Configurador de cocina con distribución en L y vista dinámica"
            />
          </picture>
          <div className="caption">
            <span>Vista del configurador</span>
            <span>Valores de demostración</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
export function Contact({ standalone = false }: Heading) {
  const Title = standalone ? "h1" : "h2";
  return (
    <section className="grid contact">
      <div>
        <Index number="05">Contacto</Index>
        <Title>
          Construyamos tu
          <br />
          próximo proyecto.
        </Title>
      </div>
      <div className="reach">
        {standalone ? (
          <p>
            Los canales de asesoramiento todavía no están habilitados. Mientras
            tanto, podés explorar opciones para tu cocina y obtener una
            estimación de demostración.
          </p>
        ) : (
          <Link className="cta" href="/contacto">
            Hablemos de tu proyecto
            <ArrowUpRight />
          </Link>
        )}
        <div className="flex">
          <span>WhatsApp</span>
          <span>Correo electrónico</span>
        </div>
        <div className="note">Canales pendientes de habilitación.</div>
      </div>
    </section>
  );
}
