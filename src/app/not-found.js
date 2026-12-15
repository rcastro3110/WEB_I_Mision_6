import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-bold">Página no encontrada</h1>
        <p className="mt-2">Esta criatura se ha escapado del bestiario.</p>
        <Link href="/" className="mt-4 inline-block text-indigo-600 underline hover:text-indigo-700">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
