import Configurator from "../Configurator";
import { seo } from "../seo";
export const metadata = seo("/configurador");
export default function Page() {
  return (
    <div className="configurator">
      <Configurator />
    </div>
  );
}
