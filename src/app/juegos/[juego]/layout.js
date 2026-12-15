import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarJuego } from "@/lib/datos";

// Layout anidado: envuelve el listado y las fichas de un juego.
// Los layouts también reciben params como promesa, así que hay que hacer await.
export default async function JuegoLayout({ children, params }) {
  const { juego } = await params;
  const encontrado = await buscarJuego(juego);

  // Si el juego no existe, 404 (sirve para el listado y para las fichas)
  if (!encontrado) {
    notFound();
  }

  return (
    <div>
      <div className="border-b border-indigo-100 bg-indigo-50">
        <p className="mx-auto max-w-4xl px-4 py-2 text-sm text-indigo-700">
          <Link href="/" className="underline hover:text-indigo-800">
            ← Todos los juegos
          </Link>{" "}
          / <Link href={`/juegos/${encontrado.slug}`} className="font-semibold hover:underline">{encontrado.nombre}</Link>
        </p>
      </div>
      {children}
    </div>
  );
}
