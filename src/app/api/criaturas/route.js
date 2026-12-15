import { NextResponse } from "next/server";
import { criaturas } from "@/lib/datos";


// Convierte "Mi Criatura Ñu" en "mi-criatura-nu" (para la URL)
function crearSlug(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function GET(){
    return NextResponse.json(criaturas);
}

// POST /api/criaturas → añade una criatura
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON no válido" }, { status: 400 });
  }

  const nombre = String(body.nombre ?? "").trim();
  const juego = String(body.juego ?? "").trim();
  const descripcion = String(body.descripcion ?? "").trim();

  if (!nombre || !juego || !descripcion) {
    return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
  }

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