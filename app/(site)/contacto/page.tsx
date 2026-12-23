import { seo } from "../../seo";
import { Contact, Tool } from "../Sections";
export const metadata = seo("/contacto");
export default function Page() {
  return (
    <>
      <Contact standalone />
      <Tool />
    </>
  );
}
