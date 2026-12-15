import Link from "next/link";
import { notFound } from "next/navigation";
import { criaturasDeJuego } from "@/lib/datos";

export async function generateMetadata({ params }) {
  const { juego } = await params;
  const lista = criaturasDeJuego(juego);
  return { title: lista.length > 0 ? `${lista[0].juego} · Bestiario` : "Juego no encontrado" };
}

export default async function JuegoPage({ params }) {
  const { juego } = await params;
  const lista = criaturasDeJuego(juego);

  if (lista.length === 0) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">{lista[0].juego}</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {lista.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/juegos/${juego}/${c.slug}`}
              className="block h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-600 focus-visible:outline-2 focus-visible:outline-indigo-600"
            >
              <span className="text-lg font-semibold">{c.nombre}</span>
              <span className="mt-1 line-clamp-2 block text-sm text-slate-600">
                {c.descripcion}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
