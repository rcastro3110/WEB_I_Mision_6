import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Bestiario",
  description: "Criaturas de un mundo inventado",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <nav className="flex gap-4 border-b p-4">
          <Link href="/" className="font-bold hover:underline">Inicio</Link>
          <Link href="/nueva" className="hover:underline">Nueva criatura</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}