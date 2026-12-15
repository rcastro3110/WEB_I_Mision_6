"use client"; // Next exige que error.js sea Client Component, y el botón usa onClick

export default function Error({ retry }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 role="alert" className="text-2xl font-bold text-red-600">
          Algo ha fallado
        </h1>
        <p className="mt-2">No hemos podido cargar esta página del bestiario.</p>
        <button
          onClick={() => retry()}
          className="mt-4 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Reintentar
        </button>
      </div>
    </main>
  );
}
