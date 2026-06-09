# API REST

La API valida entradas con Zod y usa Prisma para consultas optimizadas.

## Catalogo

`GET /api/anime`

Parametros: `search`, `genre`, `studio`, `status`, `score`, `sort`, `page`, `limit`.

`POST /api/anime`, `PUT /api/anime/[id]` y `DELETE /api/anime/[id]` cubren el panel administrativo.

## Usuario demo

Favoritos, watchlist y reviews usan un usuario demo creado automaticamente desde `DEMO_USER_EMAIL`.
