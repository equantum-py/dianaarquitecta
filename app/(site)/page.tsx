import { seo } from "../seo";
import { Hero, Studio, Projects, Tool, Contact } from "./Sections";
export const metadata = seo("/");
export default function Home() {
  return (
    <>
      <Hero />
      <Studio />
      <Projects />
      <Tool />
      <Contact />
    </>
  );
}
