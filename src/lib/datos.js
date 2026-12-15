// Lista en memoria. Va en globalThis para que la API y las páginas
// vean la MISMA lista (así lo recomienda el PDF).
globalThis.__criaturas ??= [
  {
    slug: "goomba",
    nombre: "Goomba",
    juego: "Super Mario Odyssey",
    juegoSlug: "super-mario-odyssey",
    descripcion: "Los Goombas son una especie basada en hongos, capaces de hablar.",
  },
  {
    slug: "koopa-troopa",
    nombre: "Koopa Troopa",
    juego: "Super Mario Odyssey",
    juegoSlug: "super-mario-odyssey",
    descripcion: "Los Koopa Troopas son criaturas parecidas a tortugas con caparazones removibles.",
  },
  {
    slug: "boopee",
    nombre: "Boopee",
    juego: "Astro Bot",
    juegoSlug: "astro-bot",
    descripcion: "Los Boopees son seres morados, amarillos o verdes con dos pies grises y dos segmentos en sus cuerpos.",
  },
  {
    slug: "ratty-bug",
    nombre: "Ratty Bug",
    juego: "Queen´s Domain",
    juegoSlug: "queen-s-domain",
    descripcion: "Una criatura bastante grande, parecida a una rata, adornada con un caparazón y alas de color rojo brillante.",
  },
];

export const criaturas = globalThis.__criaturas;

// Las funciones de lectura son async aunque los datos estén en memoria:
// así las páginas usan el mismo patrón (await en un Server Component async)
// que usarían con una base de datos o una API externa.

export async function obtenerCriaturas() {
  return criaturas;
}

// Lista de juegos sin repetir, con cuántas criaturas tiene cada uno
export async function obtenerJuegos() {
  const porSlug = criaturas.reduce((acc, c) => {
    const actual = acc[c.juegoSlug] ?? { slug: c.juegoSlug, nombre: c.juego, total: 0 };
    return { ...acc, [c.juegoSlug]: { ...actual, total: actual.total + 1 } };
  }, {});
  return Object.values(porSlug);
}

// Un juego por su slug, o undefined si no existe
export async function buscarJuego(juegoSlug) {
  const juegos = await obtenerJuegos();
  return juegos.find((j) => j.slug === juegoSlug);
}

export async function criaturasDeJuego(juegoSlug) {
  return criaturas.filter((c) => c.juegoSlug === juegoSlug);
}

export async function buscarCriatura(juegoSlug, slug) {
  return criaturas.find((c) => c.juegoSlug === juegoSlug && c.slug === slug);
}

// Por slug sin juego (para la API): devuelve la primera que coincida
export async function buscarCriaturaPorSlug(slug) {
  return criaturas.find((c) => c.slug === slug);
}