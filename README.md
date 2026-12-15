# Bestiario

Misión M6 · Boss Final: Next.js — Web Development I.

App en Next.js 16 (App Router) + React 19 + Tailwind v4, en JavaScript, donde se guardan las criaturas que te has encontrado en distintos juegos. Ves la lista de juegos, entras en uno para ver sus criaturas, abres la ficha de cada una y puedes añadir una nueva con un formulario. La criatura aparece sola en su juego al guardarla. Tiene una API propia (`/api/criaturas`) que consume el formulario.

## Qué se puede hacer

- Ver en la portada la lista de juegos, que sale de las criaturas guardadas.
- Entrar en un juego y ver sus criaturas, y abrir la ficha de cada una.
- Añadir una criatura: nombre, juego y descripción. Si el juego es nuevo, aparece en la portada.
- Ver un error junto al formulario si faltan datos o si esa criatura ya existe en ese juego.
- Ver una página 404 propia si el juego o la criatura de la URL no existen, y una pantalla de error con botón de reintentar si algo falla al pintar.

## Estructura de rutas

```
src/app/
├── layout.js                       layout raíz con el menú
├── page.js                         / → lista de juegos
├── error.js                        pantalla de error con botón de reintentar
├── not-found.js                    404 propio
├── nueva/page.js                   /nueva → formulario
├── juegos/[juego]/
│   ├── layout.js                   layout anidado: nombre del juego, enlace de vuelta y 404
│   ├── page.js                     /juegos/[juego] → criaturas del juego
│   └── [criatura]/page.js          /juegos/[juego]/[criatura] → ficha
└── api/criaturas/
    ├── route.js                    GET (lista) y POST (crear)
    └── [slug]/route.js             GET de una criatura, 404 si no existe
src/components/FormularioCriatura.jsx   formulario (React Hook Form + Zod)
src/lib/datos.js                    datos en memoria y funciones para leerlos
src/lib/esquemas.js                 esquema Zod de una criatura
src/lib/slug.js                     convierte un nombre en slug para la URL
```

## Uso de IA

Usé Claude como guía paso a paso, a mano y sin agente de código. Le pedí que me explicara los conceptos de la unidad (rutas, Server y Client Components, Route Handlers) y que me diera el código por pasos pequeños. La idea, la estructura por juegos y los datos los decidí yo.

Prompts que usé (resumidos y redactados de nuevo; el sentido es el de lo que pedí):
- «Busquemos una idea de proyecto más original que la del ejemplo de clase.»
- «¿Tiene sentido organizar la web con una página por juego y, dentro, sus criaturas, o complica demasiado el proyecto?»
- «¿Hace falta comprobar que no se repitan criaturas, o eso es un extra que no pide el enunciado?»

Cómo verifiqué lo generado: probé cada paso en el navegador antes de seguir, comprobé el POST de la API desde la consola del navegador (que devolvía 201 y la criatura aparecía en `/api/criaturas`), forcé un `throw` en la ficha para ver la pantalla de `error.js`, y ejecuté `npm run build` hasta que compiló sin errores. En la tabla de rutas del build vi que la portada salía como estática y añadí `force-dynamic`. También usé `console.log(await params)` para encontrar por qué un nombre de carpeta no coincidía con el código.

## Autopsia

1. **Juego → criaturas, con rutas dinámicas anidadas.** Quise que cada juego tuviera su propia página con sus criaturas, y que añadir un juego nuevo no obligara a crear ficheros. Por eso hay una sola carpeta `[juego]` y otra `[criatura]` dentro, y la lista de juegos de la portada no es una tabla aparte: sale de los valores distintos del campo `juego` de las criaturas. Con una lista de juegos aparte habría que mantenerla a mano y podría contradecir a las criaturas. El coste es que el slug del juego se calcula del nombre que escribe el usuario.

2. **Datos en memoria, no en una base de datos.** Guardé las criaturas en un array en `globalThis` para que la API y las páginas vean la misma lista (Next empaqueta por separado páginas y Route Handlers, y con un array de módulo cada parte tendría su copia). Descarté una base de datos porque la unidad no la enseña y el tiempo era corto. El coste es que lo que se añade desde el formulario se pierde al reiniciar el servidor; lo que se quede fijo hay que escribirlo en `datos.js`.

3. **Formulario con React Hook Form y Zod, y un solo esquema.** Seguí el stack de la unidad 4: el formulario usa `useForm` con `zodResolver`, y el mismo esquema de `lib/esquemas.js` lo vuelve a comprobar el `POST` de la API con `safeParse`, porque el servidor nunca debe fiarse del cliente. La API responde 201 si crea la criatura, 400 si el JSON está roto o los datos no pasan el esquema, y 409 si esa criatura ya existe en ese juego. Descarté validar solo con `required` del navegador porque las reglas quedarían repartidas entre el formulario y la API. El coste es añadir dos librerías (`react-hook-form` y `@hookform/resolvers`).