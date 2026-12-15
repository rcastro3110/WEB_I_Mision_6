"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormularioCriatura() {
    const router = useRouter();
    const [mensaje, setMensaje] = useState("");

    async function enviar(evento) {
        evento.preventDefault();
        setMensaje("");
        const datos = new FormData(evento.currentTarget);

        const respuesta = await fetch("/api/criaturas", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: datos.get("nombre"),
                juego: datos.get("juego"),
                descripcion: datos.get("descripcion"),
            }),
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            setMensaje(resultado.error);
            return;
        }

        router.push(`/juegos/${resultado.juegoSlug}/${resultado.slug}`)
    }

    return (
        <form onSubmit={enviar} className="mt-4 flex max-w-md flex-col gap-3">
            <input name="nombre" placeholder="Nombre de la criatura" required className="border px-2 py-1" />
            <input name="juego" placeholder="Juego" required className="border px-2 py-1" />
            <textarea name="descripcion" placeholder="Descripción" required className="border px-2 py-1" />
            <button type="submit" className="cursor-pointer rounded bg-black px-4 py-2 text-white">
                Guardar criatura
            </button>
            {mensaje && <p role="alert" className="text-red-600">{mensaje}</p>}
        </form>
    );
}