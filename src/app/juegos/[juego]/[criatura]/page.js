import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarCriatura } from "@/lib/datos";

export async function generateMetadata({ params }) {
  const { juego, criatura } = await params;
  const encontrada = await buscarCriatura(juego, criatura);
  return { title: encontrada ? `${encontrada.nombre} · Bestiario` : "Criatura no encontrada" };
}

export default async function CriaturaPage({ params }) {
  const { juego, criatura } = await params;
  const encontrada = await buscarCriatura(juego, criatura);

  if (!encontrada) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-indigo-600">{encontrada.juego}</p>
        <h1 className="mt-1 text-3xl font-bold">{encontrada.nombre}</h1>
        <p className="mt-4">{encontrada.descripcion}</p>
      </article>
      <Link
        href={`/juegos/${juego}`}
        className="mt-6 inline-block text-indigo-600 underline hover:text-indigo-700"
      >
        ← Volver a {encontrada.juego}
      </Link>
    </main>
  );
}
