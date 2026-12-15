import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <p className="mt-2">Esta criatura se ha escapado del bestiario.</p>
      <Link href="/" className="mt-4 inline-block underline">
        Volver al inicio
      </Link>
    </main>
  );
}