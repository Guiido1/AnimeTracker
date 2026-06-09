# AnimeTracker — Modelo de Datos (ERD + Schema Prisma)
**Versión:** 1.0  
**Base de datos:** PostgreSQL  
**ORM:** Prisma  

---

## Índice

1. [Diagrama ERD](#1-diagrama-erd)
2. [Descripción de entidades](#2-descripción-de-entidades)
3. [Decisiones de diseño](#3-decisiones-de-diseño)
4. [Índices y performance](#4-índices-y-performance)
5. [Enums](#5-enums)
6. [Estrategia de migraciones](#6-estrategia-de-migraciones)
7. [Estrategia de seed](#7-estrategia-de-seed)

---

## 1. Diagrama ERD

```
┌─────────────────┐         ┌──────────────────┐
│      User       │         │  RefreshToken    │
├─────────────────┤         ├──────────────────┤
│ id (PK)         │◄────────│ userId (FK)      │
│ email (UQ)      │  1:N    │ token (UQ)       │
│ username (UQ)   │         │ expiresAt        │
│ passwordHash    │         │ revoked          │
│ displayName     │         └──────────────────┘
│ avatarUrl       │
│ bio             │         ┌──────────────────┐
│ isEmailVerified │         │  LibraryEntry    │
│ emailVerifyToken│         ├──────────────────┤
│ resetPwdToken   │◄────────│ userId (FK)      │
│ resetPwdExpires │  1:N    │ animeId (FK)     │──────────────────┐
│ createdAt       │         │ status           │                  │
│ updatedAt       │         │ episodesWatched  │                  │
└─────────────────┘         │ personalScore    │                  │
                            │ notes            │                  │
                            │ startedAt        │                  ▼
                            │ finishedAt       │   ┌─────────────────────────┐
                            └──────────────────┘   │          Anime          │
                                                   ├─────────────────────────┤
┌─────────────────┐                                │ id (PK)                 │
│     Genre       │                                │ slug (UQ)               │
├─────────────────┤         ┌──────────────────┐   │ title                   │
│ id (PK)         │◄────────│  AnimeGenre      │   │ titleEnglish            │
│ name (UQ)       │  N:M    ├──────────────────┤   │ titleJapanese           │
│ slug (UQ)       │         │ animeId (FK, PK) │──►│ synopsis                │
└─────────────────┘         │ genreId (FK, PK) │   │ coverImageUrl           │
                            └──────────────────┘   │ bannerImageUrl          │
                                                   │ trailerUrl              │
┌─────────────────┐                                │ type (enum)             │
│   Character     │                                │ status (enum)           │
├─────────────────┤         ┌──────────────────┐   │ episodeCount            │
│ id (PK)         │◄────────│ AnimeCharacter   │   │ episodeDuration         │
│ name            │  N:M    ├──────────────────┤   │ score                   │
│ imageUrl        │         │ animeId (FK, PK) │──►│ popularity              │
│ description     │         │ charId  (FK, PK) │   │ season                  │
└─────────────────┘         │ role             │   │ year                    │
                            │ voiceActor       │   │ studio                  │
                            └──────────────────┘   │ source                  │
                                                   │ ageRating               │
┌──────────────────────┐                           │ createdAt               │
│  StreamingPlatform   │    ┌──────────────────┐   │ updatedAt               │
├──────────────────────┤    │  StreamingAvail. │   └─────────────────────────┘
│ id (PK)              │◄───│ platformId (FK)  │              ▲
│ name (UQ)            │N:M │ animeId   (FK)   │──────────────┘
│ slug (UQ)            │    │ accessType(enum) │
│ logoUrl              │    │ audioType (enum) │
│ websiteUrl           │    │ url              │
└──────────────────────┘    │ region           │
                            └──────────────────┘
```

### Cardinalidades

| Relación | Tipo | Notas |
|---|---|---|
| User → RefreshToken | 1:N | Un usuario puede tener múltiples tokens activos (multi-device) |
| User → LibraryEntry | 1:N | Un usuario tiene muchas entradas en su biblioteca |
| Anime → LibraryEntry | 1:N | Un anime puede estar en la biblioteca de muchos usuarios |
| Anime ↔ Genre | N:M | Tabla de unión `AnimeGenre` |
| Anime ↔ Character | N:M | Tabla de unión `AnimeCharacter` con metadatos (rol, voice actor) |
| Anime ↔ StreamingPlatform | N:M | Tabla de unión `StreamingAvailability` con metadatos (accessType, audioType, region) |

---

## 2. Descripción de entidades

### User

Representa a un usuario registrado en el sistema.

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | UUID | PK generado automáticamente |
| `email` | String (UQ) | Email único, usado para autenticación |
| `username` | String (UQ) | Nombre público único del usuario |
| `passwordHash` | String | Hash bcrypt de la contraseña |
| `displayName` | String? | Nombre visible opcional (diferente al username) |
| `avatarUrl` | String? | URL de imagen de perfil |
| `bio` | String? | Descripción corta del usuario |
| `isEmailVerified` | Boolean | Si el email fue verificado |
| `emailVerifyToken` | String? | Token de verificación de email |
| `resetPasswordToken` | String? | Token para recuperación de contraseña |
| `resetPasswordExpires` | DateTime? | Expiración del token de recuperación |

---

### RefreshToken

Almacena los refresh tokens activos para soporte de múltiples dispositivos y rotación segura.

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | UUID | PK |
| `token` | String (UQ) | El token en sí (guardado hasheado en producción) |
| `userId` | UUID (FK) | Usuario propietario |
| `expiresAt` | DateTime | Cuándo expira el token |
| `revoked` | Boolean | Si fue invalidado manualmente |

**Lógica de rotación:** Cuando el usuario hace refresh, el token viejo se marca `revoked = true` y se crea uno nuevo. Si se detecta un token revocado siendo usado, se invalidan TODOS los tokens del usuario (posible robo de token).

---

### Anime

Entidad central del catálogo. Contiene todos los metadatos de un anime.

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | UUID | PK |
| `slug` | String (UQ) | URL-friendly identifier (ej: `attack-on-titan`) |
| `title` | String | Título principal (romaji) |
| `titleEnglish` | String? | Título en inglés |
| `titleJapanese` | String? | Título en japonés |
| `synopsis` | String? | Descripción/sinopsis |
| `coverImageUrl` | String? | Imagen de portada (cuadrada) |
| `bannerImageUrl` | String? | Imagen banner (horizontal) para la ficha |
| `trailerUrl` | String? | URL del trailer (YouTube embed) |
| `type` | AnimeType | TV, MOVIE, OVA, ONA, SPECIAL |
| `status` | EmissionStatus | AIRING, FINISHED, UPCOMING, CANCELLED |
| `episodeCount` | Int? | Cantidad total de episodios (null si no se sabe) |
| `episodeDuration` | Int? | Duración en minutos por episodio |
| `score` | Float? | Puntuación global (0.0 – 10.0) |
| `popularity` | Int? | Ranking de popularidad |
| `season` | String? | spring / summer / fall / winter |
| `year` | Int? | Año de emisión |
| `studio` | String? | Estudio de animación |
| `source` | String? | manga / light novel / original / etc. |
| `ageRating` | String? | PG, PG-13, R17+, etc. |

---

### Genre

Catálogo de géneros. Se carga una vez en seed.

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | UUID | PK |
| `name` | String (UQ) | Nombre del género (ej: "Action") |
| `slug` | String (UQ) | URL-friendly (ej: "action") |

Géneros iniciales del seed: Action, Adventure, Comedy, Drama, Fantasy, Horror, Mecha, Mystery, Romance, Sci-Fi, Slice of Life, Sports, Supernatural, Thriller, Isekai, Psychological, Historical, Music, Ecchi, Hentai.

---

### Character

Personajes de los animes. Un personaje puede aparecer en múltiples animes (ej: crossovers).

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | UUID | PK |
| `name` | String | Nombre del personaje |
| `imageUrl` | String? | Imagen del personaje |
| `description` | String? | Descripción corta |

La tabla de unión `AnimeCharacter` agrega: `role` (MAIN / SUPPORTING) y `voiceActor`.

---

### StreamingPlatform

Catálogo de plataformas de streaming. Se carga en seed.

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | UUID | PK |
| `name` | String (UQ) | Nombre (ej: "Crunchyroll") |
| `slug` | String (UQ) | URL-friendly |
| `logoUrl` | String? | Logo de la plataforma |
| `websiteUrl` | String? | URL del sitio |

Plataformas iniciales del seed: Crunchyroll, Netflix, Funimation, Amazon Prime Video, Disney+, HiDive, Tubi, Retrocrush.

---

### StreamingAvailability

Une un anime con una plataforma e indica cómo está disponible.

| Campo | Tipo | Descripción |
|---|---|---|
| `animeId` | UUID (FK) | Anime |
| `platformId` | UUID (FK) | Plataforma |
| `accessType` | AccessType | FREE / SUBSCRIPTION / RENT / PURCHASE |
| `audioType` | AudioType | SUB / DUB / BOTH |
| `url` | String? | Link directo al anime en la plataforma |
| `region` | String? | Código ISO de región ("AR", "US", "GLOBAL") |

**Constraint de unicidad:** `(animeId, platformId, audioType, region)` — el mismo anime puede estar en Crunchyroll en SUB para AR y en DUB para US, como entradas separadas.

---

### LibraryEntry

Entrada de un usuario en su biblioteca personal.

| Campo | Tipo | Descripción |
|---|---|---|
| `userId` | UUID (FK) | Usuario |
| `animeId` | UUID (FK) | Anime |
| `status` | WatchStatus | WATCHING / COMPLETED / PENDING / DROPPED / FAVOURITE |
| `episodesWatched` | Int | Episodios vistos (0 por defecto) |
| `personalScore` | Float? | Calificación personal (0.0 – 10.0) |
| `notes` | String? | Notas privadas |
| `startedAt` | DateTime? | Cuándo empezó a verlo |
| `finishedAt` | DateTime? | Cuándo lo terminó |

**Constraint de unicidad:** `(userId, animeId)` — un usuario solo puede tener una entrada por anime.

---

## 3. Decisiones de diseño

### 3.1 UUIDs como PK en vez de Int autoincrement

**Razón:** Los UUIDs son seguros para exponer en URLs (no revelan el volumen de datos) y son compatibles con futura distribución o merge de bases de datos. Prisma los genera con `@default(uuid())`.

### 3.2 Tablas de unión explícitas para N:M

Las relaciones muchos-a-muchos usan tablas de unión explícitas (`AnimeGenre`, `AnimeCharacter`) en lugar de la sintaxis implícita de Prisma. Esto permite:
- Agregar campos extras en la relación (ej: `voiceActor` en `AnimeCharacter`)
- Ordenamiento futuro (ej: géneros por relevancia)
- Queries más eficientes con índices explícitos

### 3.3 `slug` en Anime en lugar de `id` en URLs

Las rutas del frontend usan `/anime/attack-on-titan` en lugar de `/anime/uuid`. Más legible, mejor SEO y más estable que un ID numérico.

### 3.4 `personalScore` separado del `score` global

El `score` en `Anime` es la puntuación global del catálogo (puede provenir de APIs externas como AniList). El `personalScore` en `LibraryEntry` es la calificación privada del usuario. Son conceptos distintos.

### 3.5 `region` en StreamingAvailability

La disponibilidad de streaming varía por región. Un campo `region` con código ISO permite mostrar al usuario qué plataformas están disponibles en su país.

### 3.6 Soft delete vs hard delete

No se usa soft delete en esta versión. Si un anime se elimina, se hace `onDelete: Cascade` en las relaciones dependientes. Si en el futuro se necesita historial, se puede agregar `deletedAt DateTime?` en las entidades relevantes.

---

## 4. Índices y performance

### Índices en `Anime`

```sql
-- Usados en búsqueda y filtros del catálogo
CREATE INDEX idx_animes_status ON animes(status);
CREATE INDEX idx_animes_type ON animes(type);
CREATE INDEX idx_animes_year ON animes(year);
CREATE INDEX idx_animes_score ON animes(score);
CREATE INDEX idx_animes_popularity ON animes(popularity);
CREATE INDEX idx_animes_title ON animes(title); -- Full-text search futuro
```

### Índices en `LibraryEntry`

```sql
-- Query principal: "dame todos los animes con status X del usuario Y"
CREATE INDEX idx_library_user_id ON library_entries(user_id);
CREATE INDEX idx_library_user_status ON library_entries(user_id, status);
```

### Índices en `RefreshToken`

```sql
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens(token); -- Lookup por token
```

### Índices en relaciones N:M

```sql
CREATE INDEX idx_anime_genres_genre_id ON anime_genres(genre_id);
CREATE INDEX idx_anime_characters_anime_id ON anime_characters(anime_id);
CREATE INDEX idx_streaming_anime_id ON streaming_availability(anime_id);
CREATE INDEX idx_streaming_platform_id ON streaming_availability(platform_id);
```

### Query de Dashboard (aggregation)

El módulo Dashboard necesita calcular estadísticas en tiempo real. La query principal es:

```sql
SELECT
  COUNT(*) FILTER (WHERE status = 'COMPLETED') AS completed,
  COUNT(*) FILTER (WHERE status = 'WATCHING') AS watching,
  COUNT(*) FILTER (WHERE status = 'PENDING') AS pending,
  COUNT(*) FILTER (WHERE status = 'DROPPED') AS dropped,
  SUM(a.episode_duration * le.episodes_watched) AS total_minutes
FROM library_entries le
JOIN animes a ON le.anime_id = a.id
WHERE le.user_id = $1;
```

El índice `(user_id, status)` en `library_entries` optimiza esta query.

---

## 5. Enums

### EmissionStatus
| Valor | Descripción |
|---|---|
| `AIRING` | El anime se está emitiendo actualmente |
| `FINISHED` | La emisión ya terminó |
| `UPCOMING` | Aún no ha comenzado a emitirse |
| `CANCELLED` | Fue cancelado sin terminar |

### AnimeType
| Valor | Descripción |
|---|---|
| `TV` | Serie de televisión (episódica) |
| `MOVIE` | Película |
| `OVA` | Original Video Animation (lanzamiento en video) |
| `ONA` | Original Net Animation (streaming) |
| `SPECIAL` | Episodio especial fuera de la serie principal |

### WatchStatus
| Valor | Descripción |
|---|---|
| `WATCHING` | El usuario lo está viendo actualmente |
| `COMPLETED` | El usuario lo terminó |
| `PENDING` | En la lista para ver (Plan to Watch) |
| `DROPPED` | Lo abandonó sin terminar |
| `FAVOURITE` | Marcado como favorito (puede tener otro status también) |

> **Nota sobre FAVOURITE:** En esta implementación, FAVOURITE es un estado mutuamente excluyente de los demás. Si se quisiera que un anime sea favorito Y esté en "Viendo", habría que cambiar esto por un campo `isFavourite Boolean` separado. Queda anotado para revisión en futuras iteraciones.

### AccessType
| Valor | Descripción |
|---|---|
| `FREE` | Gratis con publicidad |
| `SUBSCRIPTION` | Requiere suscripción |
| `RENT` | Alquiler por episodio o temporada |
| `PURCHASE` | Compra permanente |

### AudioType
| Valor | Descripción |
|---|---|
| `SUB` | Audio original japonés con subtítulos |
| `DUB` | Doblado al idioma local o inglés |
| `BOTH` | Disponible en ambas versiones |

---

## 6. Estrategia de migraciones

### Flujo de trabajo

```bash
# 1. Modificar schema.prisma
# 2. Generar la migración (sin aplicarla aún)
npx prisma migrate dev --name descripcion_del_cambio --create-only

# 3. Revisar el SQL generado en prisma/migrations/
# 4. Aplicar la migración
npx prisma migrate dev

# 5. En producción (Render)
npx prisma migrate deploy
```

### Convención de nombres para migraciones

```
YYYYMMDD_descripcion_corta

Ejemplos:
20240101_init_schema
20240115_add_anime_source_field
20240120_add_streaming_region
```

### Migración inicial

La primera migración `init_schema` crea todas las tablas y los índices definidos en el schema. No incluye datos.

### Reglas

- **Nunca editar** archivos de migración ya aplicados en producción.
- Cambios destructivos (eliminar columnas, cambiar tipos) siempre en una migración separada, nunca junto a features nuevas.
- Antes de cada migración en producción, hacer backup de la base de datos.

---

## 7. Estrategia de seed

### Estructura

```
prisma/
└── seed/
    ├── index.ts           ← Orquesta todo el seed
    └── data/
        ├── genres.seed.ts     ← ~20 géneros
        ├── platforms.seed.ts  ← ~8 plataformas de streaming
        └── anime.seed.ts      ← ~50 animes para desarrollo, ~500 para producción
```

### Orden de ejecución del seed

```
1. genres.seed.ts       ← Sin dependencias
2. platforms.seed.ts    ← Sin dependencias
3. anime.seed.ts        ← Depende de géneros (AnimeGenre)
4. streaming.seed.ts    ← Depende de animes y plataformas
```

### Upsert pattern (idempotente)

El seed usa `upsert` para ser idempotente — puede correrse múltiples veces sin duplicar datos:

```typescript
// Ejemplo en genres.seed.ts
await prisma.genre.upsert({
  where: { slug: 'action' },
  update: {},
  create: { name: 'Action', slug: 'action' },
});
```

### Comando

```bash
# Ejecutar seed
npx prisma db seed

# Reset completo (borra todo y reseedea)
npx prisma migrate reset
```

Configurar en `package.json`:
```json
"prisma": {
  "seed": "ts-node prisma/seed/index.ts"
}
```

---

## Próximos documentos

| # | Documento | Estado |
|---|---|---|
| 01 | Arquitectura completa | ✅ Completo |
| 02 | Modelo ERD + Schema Prisma | ✅ Este documento |
| 03 | Diseño de API REST | Pendiente |
| 04 | Estrategia de autenticación | Pendiente |
| 05 | Estrategia de testing | Pendiente |
| 06 | Estrategia de deploy (Render) | Pendiente |
