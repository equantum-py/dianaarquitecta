import "@fontsource-variable/manrope";
import "./style.css";
export const metadata = {
  title: "Configura tu cocina · Diana Arquitecta",
  icons: { icon: "data:," },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
