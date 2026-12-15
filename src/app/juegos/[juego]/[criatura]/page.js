import Link from "next/link";
import { notFound } from "next/navigation";
import { criaturas } from "@/lib/datos";

export default async function CriaturaPage({ params }) {
  const { juego, criatura } = await params;

  const encontrada = criaturas.find(
    (c) => c.juegoSlug === juego && c.slug === criatura
  );

  if (!encontrada) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{encontrada.nombre}</h1>
      <p className="mt-1 text-sm text-gray-600">{encontrada.juego}</p>
      <p className="mt-4">{encontrada.descripcion}</p>
      <Link href={`/juegos/${juego}`} className="mt-6 inline-block underline">
        ← Volver a {encontrada.juego}
      </Link>
    </main>
  );
}