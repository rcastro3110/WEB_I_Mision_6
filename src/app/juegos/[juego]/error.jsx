"use client";

export default function Error({ error, reset }) {
  return (
    <main className="p-8">
      <h2 role="alert" className="text-xl font-bold text-red-600">
        Algo ha fallado
      </h2>
      <p className="mt-2">{error.message}</p>
      <button onClick={reset} className="mt-4 cursor-pointer underline">
        Reintentar
      </button>
    </main>
  );
}