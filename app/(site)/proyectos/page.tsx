import { seo } from "../../seo";
import { Projects, Contact } from "../Sections";
export const metadata = seo("/proyectos");
export default function Page() {
  return (
    <>
      <Projects standalone />
      <Contact />
    </>
  );
}
