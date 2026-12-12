export default function JuegoLayout({ children }) {
    return (
        <div>
            <div className="bg-gray-100 p-4 text-sm">Estás dentro de un juego</div>
            {children}
        </div>
    );
}