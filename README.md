# Bestiario

Web para guardar las criaturas que te has encontrado en distintos juegos. Cada juego tiene su página con sus criaturas, y se pueden añadir criaturas nuevas con un formulario.

## Tecnologías

- Next.js 16 (App Router) con JavaScript y JSX
- React 19
- Tailwind CSS v4

## Qué tiene la página

- Portada con la lista de juegos (se generan a partir de las criaturas guardadas).
- Página de cada juego con sus criaturas.
- Ficha de cada criatura.
- Formulario para añadir una criatura nueva.
- Página 404 propia y pantalla de error.

## Estructura de rutas

```
src/app/
├── layout.jsx                      layout raíz con el menú
├── page.jsx                        / → lista de juegos
├── not-found.jsx                   404 propio
├── nueva/page.jsx                  /nueva → formulario
├── juegos/
│   ├── error.jsx                   pantalla de error de esta sección
│   └── [juego]/
│       ├── layout.jsx              layout anidado
│       ├── page.jsx                /juegos/[juego] → criaturas del juego
│       └── [criatura]/page.jsx     /juegos/[juego]/[criatura] → ficha
└── api/criaturas/route.js          API (GET y POST)
src/components/FormularioCriatura.jsx
src/lib/datos.js                    datos en memoria
```

## Server Components y Client Components

- Todo es Server Component por defecto: las páginas leen los datos directamente en el servidor.
- Solo hay dos ficheros con `'use client'`:
  - `FormularioCriatura.jsx`: usa `useState`, un manejador `onSubmit` y `useRouter`, que no funcionan en el servidor.
  - `error.jsx`: Next exige que sea Client Component y lleva un botón con `onClick`.
- `'use client'` está en el componente más pequeño posible, no en el layout ni en las páginas.

## API propia (Route Handler)

`src/app/api/criaturas/route.js`:

| Método | Qué hace | Códigos |
|---|---|---|
| GET | Devuelve la lista de criaturas | 200 |
| POST | Añade una criatura | 201 si se crea, 400 si faltan datos, 409 si esa criatura ya existe en ese juego |

El formulario consume el POST con `fetch` desde el propio proyecto.

## Manejo de errores

- `notFound()` y `not-found.jsx` cuando el juego o la criatura de la URL no existen.
- `error.jsx` para los fallos al pintar las rutas de `juegos/`.
- Se comprueba `respuesta.ok` en el formulario y se muestra el error de la API.

## Decisiones

- La portada usa `export const dynamic = "force-dynamic"` para que se regenere en cada visita; si no, Next la generaría una sola vez al hacer el build y no mostraría los juegos nuevos.
- No hay `loading.jsx`: un `loading` en `juegos/` haría que la página de «no encontrado» respondiera con estado 200 en vez de 404.
- Los datos viven en un array en memoria guardado en `globalThis`, para que la API y las páginas compartan la misma lista. Se pierde al reiniciar el servidor; en una app real habría una base de datos.

## Uso de IA

He trabajado **a mano, con Claude como consultora** (no he usado un agente de código). Claude me explicó cada paso y me dio el código, y yo lo copié, lo probé en el navegador y lo corregí.

**Qué decidí yo:**
- La idea (un bestiario de criaturas de distintos juegos), la estructura juego → criaturas y la portada de bienvenida.
- Que no se pudieran repetir criaturas dentro de un mismo juego.
- [Rellena: los nombres de juegos y criaturas que he puesto en los datos, y cualquier otra decisión tuya.]

**Qué le pedí a la IA:** explicaciones de la teoría de la unidad, la estructura de carpetas, la API, el formulario y las pantallas de error.

**Dónde se equivocó o hubo que corregir, y cómo lo detecté:**
- Me dijo que no teníamos el alias `@/`; yo comprobé que `@/lib/datos` funcionaba y es el alias por defecto de `create-next-app`.
- Al principio dijo que el formulario podía hacerse sin React Hook Form ni Zod; al leer la teoría de la U4 ese stack es el que enseña el curso, y por eso [Rellena: si al final lo usas o lo dejas como mejora].
- Al cambiar los datos en `datos.js`, la lista no se actualizaba: el `??=` de `globalThis` conserva la lista vieja mientras el servidor sigue en marcha. Lo detecté probando en el navegador y lo resolví reiniciando el servidor.
- Al renombrar la carpeta `[juegos]` a `[juego]` salía el título vacío: `params` devolvía `{ juegos: ... }`. Lo detecté con un `console.log(await params)` en la terminal.
- La portada salía como estática en `npm run build`: lo vi en la tabla de rutas (○ en vez de ƒ) y añadí `force-dynamic`.

**Cómo lo verifiqué:** probé cada ruta en el navegador, probé el POST con `fetch` desde la consola del navegador (201, 409 y 400), forcé un `throw` para ver `error.jsx`, y ejecuté `npm run build` sin errores.
