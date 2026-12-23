import { seo } from "../../seo";
import { Studio, Contact } from "../Sections";
export const metadata = seo("/sobre-mi");
export default function Page() {
  return (
    <>
      <Studio standalone />
      <Contact />
    </>
  );
}
