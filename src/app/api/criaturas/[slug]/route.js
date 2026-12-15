import { NextResponse } from "next/server";
import { buscarCriaturaPorSlug } from "@/lib/datos";

// GET /api/criaturas/goomba → una criatura, o 404 si no existe
export async function GET(request, { params }) {
  const { slug } = await params; // params es una promesa también en los Route Handlers
  const criatura = await buscarCriaturaPorSlug(slug);

  if (!criatura) {
    return NextResponse.json({ error: "Criatura no encontrada" }, { status: 404 });
  }
  return NextResponse.json(criatura);
}
