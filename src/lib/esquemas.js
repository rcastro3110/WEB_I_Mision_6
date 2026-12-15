import { z } from "zod";
import { crearSlug } from "@/lib/slug";

// El texto tiene que dar un slug para la URL: así "   " o "!!!" no valen
const tieneSlug = (texto) => crearSlug(texto) !== "";

// El mismo esquema valida el formulario (cliente) y el POST de la API (servidor)
export const criaturaSchema = z.object(
  {
    nombre: z
      .string({ error: "El nombre tiene que ser texto" })
      .min(1, "Pon un nombre")
      .refine(tieneSlug, { error: "El nombre necesita letras o números" }),
    juego: z
      .string({ error: "El juego tiene que ser texto" })
      .min(1, "Pon el juego")
      .refine(tieneSlug, { error: "El juego necesita letras o números" }),
    descripcion: z
      .string({ error: "La descripción tiene que ser texto" })
      .min(1, "Pon una descripción")
      .refine((texto) => texto.trim() !== "", { error: "Pon una descripción" }),
  },
  { error: "Los datos tienen que ser un objeto con nombre, juego y descripción" }
);
