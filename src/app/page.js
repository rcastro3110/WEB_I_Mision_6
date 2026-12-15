import Link from "next/link";
import { criaturas } from "@/lib/datos";

export const dynamic = "force-dynamic";

export default function Home() {
  const juegos = [...new Map(criaturas.map((c) => [c.juegoSlug, c.juego]))];

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Bienvenido al Bestiario</h1>
      <p className="mt-2">
        Una web para guardar las criaturas que te has encontrado en distintos juegos.
      </p>

      <h2 className="mt-8 text-xl font-bold">Juegos</h2>
      <ul className="mt-2 space-y-2">
        {juegos.map(([slug, nombre]) => (
          <li key={slug}>
            <Link href={`/juegos/${slug}`} className="underline">
              {nombre}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}