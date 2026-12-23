import { seo } from "../../seo";
import { Studio, Contact } from "../Sections";
export const metadata = seo("/servicios");
export default function Page() {
  return (
    <>
      <Studio standalone details />
      <Contact />
    </>
  );
}
