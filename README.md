# AnimeTracker Enterprise

Plataforma profesional para seguimiento de anime construida con Next.js 15, React 19, TypeScript, Prisma, PostgreSQL, TailwindCSS, Zod, React Hook Form y Lucide Icons.

## Instalacion

```bash
npm install
cp .env.example .env
```

Tambien puedes ejecutar `scripts/setup.ps1` en Windows o `scripts/setup.sh` en macOS/Linux.

Configura `DATABASE_URL` con tu base PostgreSQL.

## Base de datos

```bash
npm run prisma:migrate -- --name init
npm run seed
```

## Desarrollo

```bash
npm run dev
```

Abre `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Estructura

- `app`: rutas, vistas y API REST.
- `components`: UI reutilizable.
- `features`: logica de dominio por feature.
- `lib`: Prisma, validaciones y utilidades.
- `prisma`: schema y seed.
- `services`: capa de acceso a datos.
- `types`: tipos compartidos.
- `docs`: notas de arquitectura y API.

## API

- `GET /api/anime?search=&genre=&studio=&status=&score=&sort=&page=&limit=`
- `GET /api/anime/[id]`
- `POST /api/anime`
- `PUT /api/anime/[id]`
- `DELETE /api/anime/[id]`
- `GET /api/favorites`
- `POST /api/favorites`
- `DELETE /api/favorites?animeId=`
- `GET /api/reviews?animeId=`
- `POST /api/reviews`
- `PUT /api/reviews/[id]`
- `DELETE /api/reviews/[id]`
- `GET /api/watchlist`
- `POST /api/watchlist`

El proyecto usa un usuario demo creado por seed para permitir favoritos, watchlist y reviews sin implementar autenticacion completa.
