import { NextResponse } from "next/server";
import { criaturas } from "@/lib/datos";
import { criaturaSchema } from "@/lib/esquemas";
import { crearSlug } from "@/lib/slug";

// POST /api/criaturas → añade una criatura (lo usa FormularioCriatura)
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON no válido" }, { status: 400 });
  }

  // El servidor revalida siempre: safeParse también rechaza null, objetos y números
  const resultado = criaturaSchema.safeParse(body);
  if (!resultado.success) {
    return NextResponse.json(
      { error: "Datos no válidos: revisa el nombre, el juego y la descripción" },
      { status: 400 }
    );
  }

  const nombre = resultado.data.nombre.trim();
  const juego = resultado.data.juego.trim();
  const descripcion = resultado.data.descripcion.trim();
  const slug = crearSlug(nombre);
  const juegoSlug = crearSlug(juego);

  // Una criatura repetida en el mismo juego también es una petición no válida
  const repetida = criaturas.some(
    (c) => c.slug === slug && c.juegoSlug === juegoSlug
  );
  if (repetida) {
    return NextResponse.json(
      { error: "Esa criatura ya existe en ese juego" },
      { status: 400 }
    );
  }

  const nueva = { slug, nombre, juego, juegoSlug, descripcion };
  criaturas.push(nueva);
  return NextResponse.json(nueva, { status: 201 });
}
