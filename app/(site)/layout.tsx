import Brand from "../Brand";
import Navigation from "./Navigation";
import { KitchenLink } from "./Sections";
import "./site.css";
export default function Site({ children }: { children: React.ReactNode }) {
  return (
    <div className="institution">
      <header>
        <Brand className="brand" />
        <Navigation />
        <KitchenLink />
      </header>
      <main>{children}</main>
      <footer>
        <div className="flex spread">
          <Brand className="brand" />
          <Navigation footer />
        </div>
        <div className="info">
          <span>Datos profesionales por confirmar</span>
          <span>Redes sociales · Pendientes</span>
          <span>Información legal · Pendiente</span>
        </div>
      </footer>
    </div>
  );
}
