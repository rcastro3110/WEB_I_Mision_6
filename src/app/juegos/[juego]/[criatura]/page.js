export default async function CriaturaPage({ params }) {
    const { juego, criatura } = await params;
    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold">Criatura: {criatura}</h1>
            <p className="mt-2">Del juego: {juego}</p>
        </main>
    );
}