export default function JuegoLayout({ children }) {
  return (
    <div>
      <div className="border-b border-indigo-100 bg-indigo-50">
        <p className="mx-auto max-w-4xl px-4 py-2 text-sm text-indigo-700">
          Estás dentro de un juego
        </p>
      </div>
      {children}
    </div>
  );
}
