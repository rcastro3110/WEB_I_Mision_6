import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Bestiario",
  description: "Las criaturas que te has encontrado en tus videojuegos",
};

const claseEnlace =
  "rounded-lg px-2 py-1 hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-slate-50 text-slate-800">
        <header className="border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-4">
            <Link href="/" className={`${claseEnlace} font-bold text-indigo-600`}>
              Bestiario
            </Link>
            <Link href="/nueva" className={claseEnlace}>
              Nueva criatura
            </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
