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

  // safeParse también rechaza null, objetos y números en lugar de texto
  const resultado = criaturaSchema.safeParse(body);
  if (!resultado.success) {
    return NextResponse.json(
      { error: resultado.error.issues[0].message },
      { status: 400 }
    );
  }

  const { nombre, juego, descripcion } = resultado.data;
  const slug = crearSlug(nombre);
  const juegoSlug = crearSlug(juego);

  const repetida = criaturas.some(
    (c) => c.slug === slug && c.juegoSlug === juegoSlug
  );
  if (repetida) {
    return NextResponse.json(
      { error: "Esa criatura ya existe en ese juego" },
      { status: 409 }
    );
  }

  const nueva = { slug, nombre, juego, juegoSlug, descripcion };
  criaturas.push(nueva);
  return NextResponse.json(nueva, { status: 201 });
}
