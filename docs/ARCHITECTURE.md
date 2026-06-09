# Arquitectura

AnimeTracker usa un monolito modular con Next.js App Router.

- `app`: server components, route handlers y paginas.
- `features`: componentes con comportamiento por dominio.
- `services`: acceso a datos y reglas de aplicacion.
- `lib`: Prisma, Zod, usuario demo y utilidades.
- `prisma`: modelo normalizado y seed.

El catalogo pagina en base de datos y filtra con condiciones Prisma. Las relaciones `AnimeGenre` y `AnimeStudio` permiten escalar sin guardar listas hardcodeadas.
