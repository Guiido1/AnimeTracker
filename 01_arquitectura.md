# AnimeTracker — Arquitectura Completa
**Versión:** 1.0  
**Stack:** Next.js 14 · NestJS · PostgreSQL · Prisma · Docker · Render  
**Patrón:** Modular Monolith + Clean Architecture

---

## Índice

1. [Decisiones arquitectónicas](#1-decisiones-arquitectónicas)
2. [Vista general del sistema](#2-vista-general-del-sistema)
3. [Estructura del Backend (NestJS)](#3-estructura-del-backend-nestjs)
4. [Estructura del Frontend (Next.js)](#4-estructura-del-frontend-nextjs)
5. [Estructura del repositorio](#5-estructura-del-repositorio)
6. [Convenciones de código](#6-convenciones-de-código)
7. [Variables de entorno](#7-variables-de-entorno)

---

## 1. Decisiones arquitectónicas

### 1.1 Modular Monolith

**¿Qué es?**  
Un único backend que está internamente organizado en módulos independientes, donde cada módulo es responsable de una sola parte del dominio (usuarios, anime, biblioteca, etc.).

**¿Por qué no microservicios desde el inicio?**  
Los microservicios requieren infraestructura compleja (service discovery, API gateway, mensajería entre servicios). Para un desarrollador solo en etapa inicial, ese overhead no tiene sentido. El Modular Monolith permite que cada módulo esté tan bien separado que, cuando sea necesario, pueda extraerse a un microservicio con cambios mínimos.

**Regla clave:** Un módulo no importa directamente las clases internas de otro módulo. Solo puede comunicarse a través de interfaces o servicios públicos expuestos.

---

### 1.2 Clean Architecture

Cada módulo del backend sigue tres capas internas:

```
┌─────────────────────────────────────┐
│           Infrastructure            │  ← Base de datos, HTTP, servicios externos
├─────────────────────────────────────┤
│            Application              │  ← Casos de uso, DTOs, lógica de flujo
├─────────────────────────────────────┤
│              Domain                 │  ← Entidades, reglas de negocio puras
└─────────────────────────────────────┘
```

- **Domain**: No depende de nada externo. Contiene las entidades y las interfaces de repositorios.
- **Application**: Orquesta el dominio. Contiene los casos de uso (ej: `CreateUserUseCase`).
- **Infrastructure**: Implementa las interfaces del dominio. Habla con la base de datos y servicios externos.

**Regla de dependencia:** Las capas internas no conocen a las externas. Domain no sabe que existe Prisma. Application no sabe que existe PostgreSQL.

---

### 1.3 API First Design

El backend expone una REST API documentada con Swagger (OpenAPI). El frontend consume esa API. Esto permite que en el futuro pueda existir una app móvil, una PWA u otro cliente sin cambiar el backend.

---

### 1.4 App Router de Next.js 14

Next.js 14 introduce el App Router con React Server Components (RSC). Se usa el patrón de **Route Groups** para separar rutas públicas de rutas protegidas sin duplicar layouts.

---

## 2. Vista general del sistema

```
┌──────────────────────────────────────────────────────────────────┐
│                          CLIENTE                                  │
│                                                                  │
│   Browser → Next.js (App Router)                                 │
│             ├── Server Components  (SSR, fetch directo al BE)    │
│             └── Client Components  (React Query, interactividad) │
└──────────────────────────┬───────────────────────────────────────┘
                           │ HTTPS
                           ▼
┌──────────────────────────────────────────────────────────────────┐
│                     BACKEND (NestJS)                             │
│                                                                  │
│   REST API (/api/v1/...)                                         │
│   ├── AuthModule       → JWT + Refresh Tokens                    │
│   ├── UsersModule      → Perfil de usuario                       │
│   ├── AnimeModule      → Catálogo completo                       │
│   ├── LibraryModule    → Biblioteca personal                     │
│   ├── DashboardModule  → Estadísticas                            │
│   └── StreamingModule  → Disponibilidad / "Dónde Ver"            │
└──────────────────────────┬───────────────────────────────────────┘
                           │ Prisma ORM
                           ▼
┌──────────────────────────────────────────────────────────────────┐
│                   BASE DE DATOS (PostgreSQL)                     │
│                   Render Managed PostgreSQL                      │
└──────────────────────────────────────────────────────────────────┘
```

---

## 3. Estructura del Backend (NestJS)

```
backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   │   └── token.entity.ts
│   │   │   │   ├── repositories/
│   │   │   │   │   └── token.repository.interface.ts
│   │   │   │   └── services/
│   │   │   │       └── password.service.ts
│   │   │   ├── application/
│   │   │   │   ├── use-cases/
│   │   │   │   │   ├── login.use-case.ts
│   │   │   │   │   ├── register.use-case.ts
│   │   │   │   │   ├── refresh-token.use-case.ts
│   │   │   │   │   ├── logout.use-case.ts
│   │   │   │   │   ├── forgot-password.use-case.ts
│   │   │   │   │   └── reset-password.use-case.ts
│   │   │   │   └── dtos/
│   │   │   │       ├── login.dto.ts
│   │   │   │       ├── register.dto.ts
│   │   │   │       └── refresh-token.dto.ts
│   │   │   ├── infrastructure/
│   │   │   │   ├── repositories/
│   │   │   │   │   └── prisma-token.repository.ts
│   │   │   │   ├── guards/
│   │   │   │   │   ├── jwt-auth.guard.ts
│   │   │   │   │   └── refresh-token.guard.ts
│   │   │   │   └── strategies/
│   │   │   │       ├── jwt.strategy.ts
│   │   │   │       └── refresh-token.strategy.ts
│   │   │   ├── auth.controller.ts
│   │   │   └── auth.module.ts
│   │   │
│   │   ├── users/
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   │   └── user.entity.ts
│   │   │   │   └── repositories/
│   │   │   │       └── user.repository.interface.ts
│   │   │   ├── application/
│   │   │   │   ├── use-cases/
│   │   │   │   │   ├── get-user.use-case.ts
│   │   │   │   │   ├── update-user.use-case.ts
│   │   │   │   │   └── change-password.use-case.ts
│   │   │   │   └── dtos/
│   │   │   │       ├── update-user.dto.ts
│   │   │   │       └── user-response.dto.ts
│   │   │   ├── infrastructure/
│   │   │   │   └── repositories/
│   │   │   │       └── prisma-user.repository.ts
│   │   │   ├── users.controller.ts
│   │   │   └── users.module.ts
│   │   │
│   │   ├── anime/
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   │   ├── anime.entity.ts
│   │   │   │   │   ├── genre.entity.ts
│   │   │   │   │   └── character.entity.ts
│   │   │   │   ├── repositories/
│   │   │   │   │   └── anime.repository.interface.ts
│   │   │   │   └── value-objects/
│   │   │   │       └── emission-status.vo.ts
│   │   │   ├── application/
│   │   │   │   ├── use-cases/
│   │   │   │   │   ├── get-anime.use-case.ts
│   │   │   │   │   ├── list-anime.use-case.ts
│   │   │   │   │   ├── search-anime.use-case.ts
│   │   │   │   │   └── get-anime-by-slug.use-case.ts
│   │   │   │   └── dtos/
│   │   │   │       ├── anime-response.dto.ts
│   │   │   │       ├── anime-list-response.dto.ts
│   │   │   │       └── anime-filters.dto.ts
│   │   │   ├── infrastructure/
│   │   │   │   └── repositories/
│   │   │   │       └── prisma-anime.repository.ts
│   │   │   ├── anime.controller.ts
│   │   │   └── anime.module.ts
│   │   │
│   │   ├── library/
│   │   │   ├── domain/
│   │   │   │   ├── entities/
│   │   │   │   │   └── library-entry.entity.ts
│   │   │   │   ├── repositories/
│   │   │   │   │   └── library.repository.interface.ts
│   │   │   │   └── value-objects/
│   │   │   │       └── watch-status.vo.ts
│   │   │   ├── application/
│   │   │   │   ├── use-cases/
│   │   │   │   │   ├── add-to-library.use-case.ts
│   │   │   │   │   ├── update-library-entry.use-case.ts
│   │   │   │   │   ├── remove-from-library.use-case.ts
│   │   │   │   │   ├── get-user-library.use-case.ts
│   │   │   │   │   └── update-episode-progress.use-case.ts
│   │   │   │   └── dtos/
│   │   │   │       ├── add-to-library.dto.ts
│   │   │   │       ├── update-library-entry.dto.ts
│   │   │   │       └── library-entry-response.dto.ts
│   │   │   ├── infrastructure/
│   │   │   │   └── repositories/
│   │   │   │       └── prisma-library.repository.ts
│   │   │   ├── library.controller.ts
│   │   │   └── library.module.ts
│   │   │
│   │   ├── dashboard/
│   │   │   ├── application/
│   │   │   │   ├── use-cases/
│   │   │   │   │   └── get-user-stats.use-case.ts
│   │   │   │   └── dtos/
│   │   │   │       └── dashboard-stats.dto.ts
│   │   │   ├── dashboard.controller.ts
│   │   │   └── dashboard.module.ts
│   │   │
│   │   └── streaming/
│   │       ├── domain/
│   │       │   ├── entities/
│   │       │   │   └── streaming-availability.entity.ts
│   │       │   └── value-objects/
│   │       │       └── access-type.vo.ts
│   │       ├── application/
│   │       │   ├── use-cases/
│   │       │   │   └── get-streaming-by-anime.use-case.ts
│   │       │   └── dtos/
│   │       │       └── streaming-response.dto.ts
│   │       ├── infrastructure/
│   │       │   └── repositories/
│   │       │       └── prisma-streaming.repository.ts
│   │       ├── streaming.controller.ts
│   │       └── streaming.module.ts
│   │
│   ├── shared/
│   │   ├── domain/
│   │   │   ├── exceptions/
│   │   │   │   ├── not-found.exception.ts
│   │   │   │   ├── unauthorized.exception.ts
│   │   │   │   ├── conflict.exception.ts
│   │   │   │   └── validation.exception.ts
│   │   │   └── value-objects/
│   │   │       ├── pagination.vo.ts
│   │   │       └── uuid.vo.ts
│   │   ├── application/
│   │   │   └── decorators/
│   │   │       └── current-user.decorator.ts
│   │   └── infrastructure/
│   │       ├── database/
│   │       │   ├── prisma.service.ts
│   │       │   └── prisma.module.ts
│   │       ├── config/
│   │       │   ├── app.config.ts
│   │       │   ├── jwt.config.ts
│   │       │   └── database.config.ts
│   │       ├── filters/
│   │       │   └── global-exception.filter.ts
│   │       ├── interceptors/
│   │       │   ├── logging.interceptor.ts
│   │       │   └── transform-response.interceptor.ts
│   │       └── pipes/
│   │           └── validation.pipe.ts
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed/
│       ├── index.ts
│       └── data/
│           └── anime.seed.ts
│
├── test/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docker/
│   └── Dockerfile
│
├── .env
├── .env.example
├── docker-compose.yml
├── nest-cli.json
├── tsconfig.json
├── tsconfig.build.json
├── eslint.config.js
├── prettier.config.js
└── package.json
```

---

### 3.1 Responsabilidad de cada capa

| Capa | Carpeta | Qué contiene | Qué NO debe contener |
|---|---|---|---|
| Domain | `domain/` | Entidades, interfaces de repositorios, value objects, excepciones de dominio | Imports de Prisma, NestJS, HTTP |
| Application | `application/` | Casos de uso, DTOs | Lógica de acceso a datos, decoradores de NestJS |
| Infrastructure | `infrastructure/` | Implementaciones Prisma, Guards, Strategies | Lógica de negocio |
| Presentación | `*.controller.ts` | Rutas HTTP, validación de entrada, manejo de respuestas | Lógica de negocio directa |

---

### 3.2 Ejemplo: flujo de una petición

```
HTTP Request  →  Controller  →  UseCase  →  RepositoryInterface  →  PrismaRepository  →  PostgreSQL
                 (valida DTO)   (orquesta)   (dominio, no sabe    (infraestructura,
                                              nada de Prisma)      implementa la interfaz)
```

---

## 4. Estructura del Frontend (Next.js)

```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── layout.tsx               ← Layout sin navbar (páginas públicas)
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (protected)/
│   │   │   ├── layout.tsx               ← Layout con navbar + sidebar
│   │   │   ├── catalog/
│   │   │   │   └── page.tsx             ← Lista de animes con filtros
│   │   │   ├── anime/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx         ← Ficha completa del anime
│   │   │   ├── library/
│   │   │   │   └── page.tsx             ← Biblioteca personal del usuario
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx             ← Estadísticas personales
│   │   │   └── profile/
│   │   │       └── page.tsx             ← Perfil y configuración
│   │   │
│   │   ├── layout.tsx                   ← Root layout (providers globales)
│   │   ├── page.tsx                     ← Redirect a /catalog o /login
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   └── loading.tsx
│   │
│   ├── components/
│   │   ├── ui/                          ← Componentes de Shadcn/UI (auto-generados)
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── select.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── ...
│   │   │
│   │   ├── common/                      ← Componentes compartidos entre features
│   │   │   ├── navbar/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── NavbarUserMenu.tsx
│   │   │   ├── sidebar/
│   │   │   │   └── Sidebar.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── Pagination.tsx
│   │   │
│   │   └── features/                   ← Componentes específicos de cada feature
│   │       ├── auth/
│   │       │   ├── LoginForm.tsx
│   │       │   ├── RegisterForm.tsx
│   │       │   └── ForgotPasswordForm.tsx
│   │       │
│   │       ├── anime/
│   │       │   ├── AnimeCard.tsx        ← Card en el catálogo (imagen, nombre, score)
│   │       │   ├── AnimeGrid.tsx        ← Grid responsive de AnimeCards
│   │       │   ├── AnimeFilters.tsx     ← Panel de filtros laterales
│   │       │   ├── AnimeDetail/
│   │       │   │   ├── AnimeHeader.tsx
│   │       │   │   ├── AnimeInfo.tsx
│   │       │   │   ├── AnimeCharacters.tsx
│   │       │   │   └── AnimeTrailer.tsx
│   │       │   └── StreamingSection.tsx ← Sección "Dónde Ver"
│   │       │
│   │       ├── library/
│   │       │   ├── LibraryTabs.tsx      ← Tabs: Visto / Viendo / Pendiente / etc.
│   │       │   ├── LibraryEntryCard.tsx
│   │       │   ├── LibraryEntryForm.tsx ← Modal para agregar/editar entrada
│   │       │   └── EpisodeProgress.tsx  ← Control de progreso de episodios
│   │       │
│   │       └── dashboard/
│   │           ├── StatsCards.tsx       ← Totales: vistos, episodios, horas
│   │           ├── GenreChart.tsx       ← Gráfico de géneros más vistos
│   │           └── StatusDistribution.tsx
│   │
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts               ← Instancia de axios con interceptors JWT
│   │   │   ├── endpoints.ts            ← Constantes de rutas de la API
│   │   │   ├── auth.api.ts             ← Funciones: login, register, refresh
│   │   │   ├── anime.api.ts            ← Funciones: getAnime, listAnime, search
│   │   │   ├── library.api.ts          ← Funciones: CRUD de biblioteca
│   │   │   └── dashboard.api.ts        ← Funciones: getStats
│   │   │
│   │   ├── validations/
│   │   │   ├── auth.schema.ts          ← Zod schemas para formularios de auth
│   │   │   ├── library.schema.ts       ← Zod schemas para biblioteca
│   │   │   └── profile.schema.ts
│   │   │
│   │   └── utils/
│   │       ├── format-date.ts
│   │       ├── format-duration.ts      ← ej: 1200 minutos → "20 horas"
│   │       └── cn.ts                   ← Utility de clases de Tailwind (clsx + twMerge)
│   │
│   ├── hooks/
│   │   ├── useAuth.ts                  ← Estado de autenticación global
│   │   ├── useAnime.ts                 ← Queries de React Query para anime
│   │   ├── useLibrary.ts               ← Queries y mutations de biblioteca
│   │   └── useDashboard.ts
│   │
│   ├── providers/
│   │   ├── QueryProvider.tsx           ← React Query client
│   │   ├── AuthProvider.tsx            ← Contexto de autenticación
│   │   └── ThemeProvider.tsx           ← Tema claro/oscuro (next-themes)
│   │
│   ├── types/
│   │   ├── anime.types.ts
│   │   ├── user.types.ts
│   │   ├── library.types.ts
│   │   └── api.types.ts                ← Tipos de respuesta genéricos de la API
│   │
│   └── middleware.ts                   ← Protección de rutas a nivel de Edge
│
├── public/
│   └── images/
│
├── .env.local
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── eslint.config.js
├── prettier.config.js
└── package.json
```

---

### 4.1 Route Groups explicados

Los paréntesis en `(auth)` y `(protected)` son **Route Groups** de Next.js. No aparecen en la URL pero permiten aplicar layouts diferentes:

- `(auth)` → Rutas públicas. Layout simple, sin navbar. Ejemplo: `/login`, `/register`
- `(protected)` → Rutas privadas. Layout con navbar + sidebar. Ejemplo: `/catalog`, `/library`

El `middleware.ts` intercepta todas las rutas de `(protected)` y redirige a `/login` si no hay token válido.

---

### 4.2 Server Components vs Client Components

| Tipo | Cuándo usarlo | Ejemplo en el proyecto |
|---|---|---|
| Server Component (por defecto) | Fetch de datos, SEO, sin interactividad | `anime/[slug]/page.tsx` — carga la ficha del anime |
| Client Component (`"use client"`) | Formularios, estado local, React Query | `LoginForm.tsx`, `AnimeFilters.tsx`, `EpisodeProgress.tsx` |

**Regla práctica:** Empezá todo como Server Component. Solo agregá `"use client"` cuando necesites estado, eventos del usuario o hooks de React.

---

## 5. Estructura del repositorio

El proyecto usará un **monorepo simple** sin herramientas complejas (no Turborepo ni Nx por ahora — eso es optimización futura).

```
animetracker/
├── backend/          ← NestJS (ver sección 3)
├── frontend/         ← Next.js (ver sección 4)
├── .github/
│   └── workflows/
│       ├── backend-ci.yml
│       └── frontend-ci.yml
├── .gitignore
└── README.md
```

---

## 6. Convenciones de código

### 6.1 Nomenclatura general

| Elemento | Convención | Ejemplo |
|---|---|---|
| Archivos TypeScript | kebab-case | `login.use-case.ts` |
| Clases | PascalCase | `LoginUseCase` |
| Interfaces | PascalCase con I prefijo | `IUserRepository` |
| Variables y funciones | camelCase | `getUserById` |
| Constantes | UPPER_SNAKE_CASE | `JWT_EXPIRATION` |
| Enums | PascalCase | `WatchStatus` |
| Valores de Enum | UPPER_SNAKE_CASE | `WatchStatus.COMPLETED` |

### 6.2 Convenciones de NestJS

```typescript
// Nomenclatura de archivos por tipo
user.entity.ts
user.repository.interface.ts
prisma-user.repository.ts
get-user.use-case.ts
update-user.dto.ts
user-response.dto.ts
users.controller.ts
users.module.ts
```

### 6.3 Convenciones de Next.js

```
// Componentes → PascalCase
AnimeCard.tsx
LoginForm.tsx

// Hooks → camelCase con prefijo "use"
useAuth.ts
useAnime.ts

// Utilities → kebab-case
format-date.ts
cn.ts
```

### 6.4 Convenciones de Git

Usando **Conventional Commits** (aplicado con Commitlint + Husky):

```bash
feat(auth): add refresh token rotation
fix(library): correct episode progress update
chore(deps): upgrade nestjs to v10.3
docs(api): add swagger decorators to anime controller
test(auth): add unit tests for login use case
refactor(anime): extract search logic to use case
```

Tipos permitidos: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, `perf`, `style`, `ci`

---

## 7. Variables de entorno

### 7.1 Backend — `.env`

```env
# App
NODE_ENV=development
PORT=3001
API_PREFIX=api/v1

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/animetracker

# JWT
JWT_SECRET=tu_secret_muy_largo_y_aleatorio
JWT_EXPIRATION=15m
JWT_REFRESH_SECRET=otro_secret_distinto_y_largo
JWT_REFRESH_EXPIRATION=7d

# Email (para verificación y recuperación)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=tu@email.com
MAIL_PASS=tu_app_password
MAIL_FROM="AnimeTracker <no-reply@animetracker.com>"

# Frontend URL (para links en emails)
FRONTEND_URL=http://localhost:3000
```

### 7.2 Frontend — `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

> **Regla importante:** Solo las variables con prefijo `NEXT_PUBLIC_` son accesibles en el browser. Las demás son solo del servidor de Next.js.

---

## Próximos documentos

| # | Documento | Estado |
|---|---|---|
| 01 | Arquitectura completa | ✅ Este documento |
| 02 | Modelo ERD + Schema Prisma | Pendiente |
| 03 | Diseño de API REST | Pendiente |
| 04 | Estrategia de autenticación | Pendiente |
| 05 | Estrategia de testing | Pendiente |
| 06 | Estrategia de deploy (Render) | Pendiente |
