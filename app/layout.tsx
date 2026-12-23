import "@fontsource-variable/manrope";
import { origin } from "./seo";
import "./style.css";
export const metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "data:," },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
