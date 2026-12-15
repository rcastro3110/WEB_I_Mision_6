import Link from "next/link";
import { obtenerJuegos } from "@/lib/datos";

// Se genera en cada visita para que salgan los juegos añadidos con el formulario
export const dynamic = "force-dynamic";

export default async function Home() {
  const juegos = await obtenerJuegos();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Bienvenido al Bestiario</h1>
      <p className="mt-2 text-slate-600">
        Una web para guardar las criaturas que te has encontrado en distintos juegos.
      </p>

      <h2 className="mt-8 text-xl font-bold">Juegos</h2>
      {juegos.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {juegos.map((j) => (
            <li key={j.slug}>
              <Link
                href={`/juegos/${j.slug}`}
                className="block rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:border-indigo-600 focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <span className="text-lg font-semibold">{j.nombre}</span>
                <span className="mt-1 block text-sm text-slate-600">
                  {j.total} {j.total === 1 ? "criatura" : "criaturas"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-slate-600">
          Todavía no hay criaturas.{" "}
          <Link href="/nueva" className="text-indigo-600 underline">
            Añade la primera
          </Link>
          .
        </p>
      )}
    </main>
  );
}
