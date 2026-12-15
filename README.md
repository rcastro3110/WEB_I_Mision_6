# Bestiario

Web para guardar las criaturas que te has encontrado en distintos juegos. Cada juego tiene su página con sus criaturas, y se pueden añadir criaturas nuevas con un formulario.

## Tecnologías

- Next.js 16 (App Router) con JavaScript y JSX
- React 19
- Tailwind CSS v4
- Zod 4 para validar los datos de una criatura

## Qué tiene la página

- Portada con la lista de juegos (se generan a partir de las criaturas guardadas).
- Página de cada juego con sus criaturas.
- Ficha de cada criatura.
- Formulario para añadir una criatura nueva.
- Página 404 propia y pantalla de error.

## Cómo probarlo

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # comprobar que compila
npm run lint
```

Recorrido: en la portada elige un juego, entra en una criatura y vuelve. Después ve a «Nueva criatura», envía el formulario vacío para ver los errores y luego uno correcto: te lleva a la ficha nueva. Prueba también una URL que no existe, como `/juegos/no-existe`, para ver el 404 propio.

URL de producción: [Rellena: enlace de Vercel, si lo despliegas]

## Estructura de rutas

```
src/app/
├── layout.js                       layout raíz con el menú
├── page.js                         / → lista de juegos
├── error.js                        pantalla de error con botón de reintento
├── not-found.js                    404 propio
├── nueva/page.js                   /nueva → formulario
├── juegos/[juego]/
│   ├── layout.js                   layout anidado
│   ├── page.js                     /juegos/[juego] → criaturas del juego
│   └── [criatura]/page.js          /juegos/[juego]/[criatura] → ficha
└── api/criaturas/route.js          API (POST)
src/components/FormularioCriatura.jsx
src/lib/datos.js                    datos en memoria y funciones para leerlos
src/lib/esquemas.js                 esquema Zod de una criatura
src/lib/slug.js                     convierte un nombre en slug para la URL
```

## Server Components y Client Components

- Todo es Server Component por defecto: las páginas leen los datos directamente de `lib/datos.js` en el servidor, sin llamar a la propia API.
- Solo hay dos ficheros con `'use client'`, cada uno con un comentario que lo justifica:
  - `FormularioCriatura.jsx`: usa `useState`, un manejador `onSubmit` y `useRouter`, que no funcionan en el servidor.
  - `error.js`: Next exige que sea Client Component y lleva un botón con `onClick`.
- `'use client'` está en el componente más pequeño posible, no en el layout ni en las páginas.

## API propia (Route Handler)

`src/app/api/criaturas/route.js`:

| Método | Qué hace | Códigos |
|---|---|---|
| POST | Añade una criatura | 201 si se crea, 400 si el JSON está roto o los datos no pasan el esquema Zod, 409 si esa criatura ya existe en ese juego |

Solo hay `POST` porque es lo único que usa la app: el formulario lo consume con `fetch`. Cualquier otro método devuelve 405. El mismo esquema de `lib/esquemas.js` valida el formulario en el cliente y la petición en el servidor con `safeParse`.

## Manejo de errores

- `notFound()` y `not-found.js` cuando el juego o la criatura de la URL no existen (responde 404).
- `error.js` en la raíz para cualquier fallo al pintar una página, con botón de reintento.
- El formulario comprueba `respuesta.ok`, muestra el error de la API y controla el fallo de red con `try/catch`. El botón se desactiva solo mientras se envía.

## Autopsia

- **Sin `loading.js`.** Un `loading` que envolviera la ficha haría que el «no encontrado» respondiera con estado 200 en vez de 404. Alternativa descartada: poner `loading.js` y mover el listado a un grupo de rutas `(listado)`; para unos datos en memoria que cargan al instante no compensaba.
- **Datos en memoria en `globalThis`.** Así la API y las páginas comparten la misma lista. Se pierde al reiniciar el servidor (y en Vercel cada instancia tiene la suya). Alternativa descartada: una base de datos, que queda fuera del temario.
- La portada usa `export const dynamic = "force-dynamic"` para que se regenere en cada visita; si no, Next la generaría una sola vez al hacer el build y no mostraría los juegos nuevos.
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
