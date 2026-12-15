import { z } from "zod";

const MAX_NOMBRE = 60;
const MAX_DESCRIPCION = 500;
// Exige al menos una letra o número para que el slug de la URL nunca quede vacío
const TIENE_LETRAS = /[a-z0-9]/i;

// El mismo esquema valida el formulario (cliente) y el POST de la API (servidor)
export const criaturaSchema = z.object({
  nombre: z
    .string({ error: "El nombre tiene que ser texto" })
    .trim()
    .min(1, { error: "Pon un nombre" })
    .max(MAX_NOMBRE, { error: `Máximo ${MAX_NOMBRE} caracteres` })
    .regex(TIENE_LETRAS, { error: "El nombre necesita letras o números" }),
  juego: z
    .string({ error: "El juego tiene que ser texto" })
    .trim()
    .min(1, { error: "Pon el juego" })
    .max(MAX_NOMBRE, { error: `Máximo ${MAX_NOMBRE} caracteres` })
    .regex(TIENE_LETRAS, { error: "El juego necesita letras o números" }),
  descripcion: z
    .string({ error: "La descripción tiene que ser texto" })
    .trim()
    .min(1, { error: "Pon una descripción" })
    .max(MAX_DESCRIPCION, { error: `Máximo ${MAX_DESCRIPCION} caracteres` }),
}, { error: "Los datos tienen que ser un objeto con nombre, juego y descripción" });
