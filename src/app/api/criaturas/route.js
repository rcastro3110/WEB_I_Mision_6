import { NextResponse } from "next/server";
import { criaturas, obtenerCriaturas } from "@/lib/datos";
import { criaturaSchema } from "@/lib/esquemas";
import { crearSlug } from "@/lib/slug";

// GET /api/criaturas → todas las criaturas
export async function GET() {
  const lista = await obtenerCriaturas();
  return NextResponse.json(lista);
}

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

  // 409 Conflict: los datos son válidos, pero chocan con una criatura que ya existe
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
