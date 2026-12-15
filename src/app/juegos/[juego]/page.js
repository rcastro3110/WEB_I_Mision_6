import Link from "next/link";
import { notFound } from "next/navigation";
import { criaturas } from "../../../lib/datos";

export default async function JuegoPage({ params }) {
  const { juego } = await params;
  const lista = criaturas.filter((c) => c.juegoSlug === juego);

  if (lista.length === 0) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{lista[0].juego}</h1>
      <ul className="mt-4 space-y-2">
        {lista.map((c) => (
          <li key={c.slug}>
            <Link href={`/juegos/${juego}/${c.slug}`} className="underline">
              {c.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}