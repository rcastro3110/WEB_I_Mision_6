"use client"; // Necesita useState, onSubmit y useRouter, que solo existen en el navegador

import { useState } from "react";
import { useRouter } from "next/navigation";
import { criaturaSchema } from "@/lib/esquemas";

const CAMPOS = ["nombre", "juego", "descripcion"];

const claseCampo =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-indigo-600 aria-invalid:border-red-600";

export default function FormularioCriatura() {
  const router = useRouter();
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    setMensaje("");
    const formulario = evento.currentTarget;
    const datos = Object.fromEntries(new FormData(formulario));

    const resultado = criaturaSchema.safeParse(datos);
    if (!resultado.success) {
      const nuevos = {};
      for (const issue of resultado.error.issues) {
        nuevos[issue.path[0]] ??= issue.message;
      }
      setErrores(nuevos);
      // Lleva el foco al primer campo con error
      const primero = CAMPOS.find((campo) => nuevos[campo]);
      formulario.elements[primero].focus();
      return;
    }
    setErrores({});

    setEnviando(true);
    try {
      const respuesta = await fetch("/api/criaturas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resultado.data),
      });
      const cuerpo = await respuesta.json();

      if (!respuesta.ok) {
        setMensaje(cuerpo.error ?? "No se ha podido guardar la criatura");
        return;
      }
      router.push(`/juegos/${cuerpo.juegoSlug}/${cuerpo.slug}`);
    } catch {
      // Fallo de red o respuesta que no es JSON
      setMensaje("No se ha podido conectar. Inténtalo de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  function campo(nombre, etiqueta, Elemento = "input") {
    const idError = `${nombre}-error`;
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={nombre} className="font-medium">
          {etiqueta}
        </label>
        <Elemento
          id={nombre}
          name={nombre}
          className={claseCampo}
          aria-invalid={errores[nombre] ? "true" : "false"}
          aria-describedby={errores[nombre] ? idError : undefined}
        />
        {errores[nombre] && (
          <p id={idError} role="alert" className="text-sm text-red-600">
            {errores[nombre]}
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {campo("nombre", "Nombre de la criatura")}
      {campo("juego", "Juego")}
      {campo("descripcion", "Descripción", "textarea")}
      <button
        type="submit"
        disabled={enviando}
        className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {enviando ? "Guardando…" : "Guardar criatura"}
      </button>
      <p role="status" className="sr-only">
        {enviando ? "Guardando la criatura" : ""}
      </p>
      {mensaje && (
        <p role="alert" className="text-red-600">
          {mensaje}
        </p>
      )}
    </form>
  );
}
