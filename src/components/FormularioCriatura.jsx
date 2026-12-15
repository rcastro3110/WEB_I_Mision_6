"use client"; // Necesita useForm, useState, onSubmit y useRouter, que solo existen en el navegador

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { criaturaSchema } from "@/lib/esquemas";

// Borde rojo si el campo tiene error, gris si no
function claseCampo(error) {
  const borde = error ? "border-red-600" : "border-slate-300";
  return `rounded-lg border ${borde} bg-white px-3 py-2 focus-visible:ring-2 focus-visible:ring-indigo-600`;
}

// Pide a la API que guarde la criatura. fetch no rechaza con 4xx/5xx: hay que mirar res.ok
async function crearCriatura(datos) {
  let respuesta;
  try {
    respuesta = await fetch("/api/criaturas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });
  } catch {
    // fetch solo rechaza por fallo de red
    throw new Error("No se ha podido conectar. Inténtalo de nuevo.");
  }
  // Si la respuesta no es JSON (por ejemplo, un 500 en HTML), seguimos con un objeto vacío
  const cuerpo = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(cuerpo.error ?? "No se ha podido guardar la criatura");
  }
  return cuerpo;
}

export default function FormularioCriatura() {
  const router = useRouter();
  const [errorServidor, setErrorServidor] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(criaturaSchema), // valida con el mismo esquema que la API
    defaultValues: { nombre: "", juego: "", descripcion: "" },
  });

  // Solo se ejecuta si Zod da los datos por buenos; si no, RHF pone el foco en el primer error
  async function onSubmit(datos) {
    setErrorServidor("");
    try {
      const nueva = await crearCriatura(datos);
      router.push(`/juegos/${nueva.juegoSlug}/${nueva.slug}`);
    } catch (error) {
      setErrorServidor(error.message);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="nombre" className="font-semibold">
          Nombre de la criatura
        </label>
        <input
          id="nombre"
          className={claseCampo(errors.nombre)}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? "error-nombre" : undefined}
          {...register("nombre")}
        />
        {errors.nombre && (
          <p id="error-nombre" role="alert" className="text-sm text-red-600">
            {errors.nombre.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="juego" className="font-semibold">
          Juego
        </label>
        <input
          id="juego"
          className={claseCampo(errors.juego)}
          aria-invalid={!!errors.juego}
          aria-describedby={errors.juego ? "error-juego" : undefined}
          {...register("juego")}
        />
        {errors.juego && (
          <p id="error-juego" role="alert" className="text-sm text-red-600">
            {errors.juego.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="descripcion" className="font-semibold">
          Descripción
        </label>
        <textarea
          id="descripcion"
          className={claseCampo(errors.descripcion)}
          aria-invalid={!!errors.descripcion}
          aria-describedby={errors.descripcion ? "error-descripcion" : undefined}
          {...register("descripcion")}
        />
        {errors.descripcion && (
          <p id="error-descripcion" role="alert" className="text-sm text-red-600">
            {errors.descripcion.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Guardando…" : "Guardar criatura"}
      </button>
      {errorServidor && (
        <p role="alert" className="text-red-600">
          {errorServidor}
        </p>
      )}
    </form>
  );
}
