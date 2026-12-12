export default async function JuegoPage({ params }) {
    const { juego } = await params;
    return (
        <main className="p-8">
        <h1 className="text-3xl font-bold">Juego: {juego}</h1>
        <p className="mt-2">Aquí irá la lista de criaturas de este juego.</p>
        </main>
    );
}