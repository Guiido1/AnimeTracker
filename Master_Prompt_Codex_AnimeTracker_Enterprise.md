# MASTER PROMPT PARA CODEX – AnimeTracker Enterprise Portfolio Edition

## IMPORTANTE

Debes GENERAR EL PROYECTO COMPLETO, no únicamente sugerencias ni fragmentos.

La entrega debe incluir TODOS los archivos necesarios para ejecutar el proyecto desde cero.

No dejes archivos como "pendientes", "TODO", "placeholder" o "implementación futura".

Debes crear:

- package.json completo
- package-lock.json si corresponde
- next.config.js
- tsconfig.json
- eslint.config.js
- postcss.config.js
- tailwind.config.js
- .env.example
- estructura completa de carpetas
- Prisma configurado
- scripts de instalación
- scripts de seed
- componentes
- páginas
- APIs
- utilidades
- documentación

El resultado debe poder ejecutarse con:

```bash
npm install
npm run dev
```

y compilar correctamente con:

```bash
npm run build
```

---

# ARCHIVOS DE ORIGEN DISPONIBLES

Utiliza y reutiliza toda la información útil presente en los archivos originales del proyecto:

- AnimeTracker.jsx
- schema.prisma
- documentación .md
- documentación .pdf
- documentación .docx
- roadmap

Conserva la lógica útil existente.

Refactoriza únicamente cuando sea necesario para mejorar calidad, rendimiento y escalabilidad.

No descartes funcionalidades existentes sin motivo.

---

# STACK OBLIGATORIO

- Next.js 15 App Router
- React 19
- TypeScript
- Prisma
- PostgreSQL
- TailwindCSS
- Zod
- React Hook Form
- Lucide Icons

---

# OBJETIVO DEL PRODUCTO

Construir una plataforma profesional para seguimiento de anime.

Debe verse como una aplicación moderna lista para portfolio o producción.

---

# ARQUITECTURA

Implementar una estructura similar a:

AnimeTracker/
├── app/
├── components/
├── features/
├── lib/
├── prisma/
├── public/
├── types/
├── hooks/
├── services/
├── data/
├── docs/
└── scripts/

Separar claramente:

- UI
- lógica de negocio
- acceso a datos
- servicios
- utilidades

---

# BASE DE DATOS

Diseñar modelos escalables.

Como mínimo:

User
Anime
Genre
Studio
Favorite
Review
Watchlist

Relaciones correctamente normalizadas.

Agregar índices.

Agregar timestamps.

Agregar slugs.

Agregar constraints.

---

# CATÁLOGO

Eliminar hardcodeos.

Preparar sistema para:

- 500 animes
- 1.000 animes
- 10.000 animes

Sin degradación importante.

Crear:

prisma/seed.ts

con dataset inicial de ejemplo.

---

# BÚSQUEDA AVANZADA

Implementar:

- búsqueda por título
- búsqueda parcial
- filtros por género
- filtros por estudio
- filtros por estado
- filtros por puntuación
- ordenamiento múltiple

Parámetros:

search
genre
studio
status
score
sort
page
limit

---

# PAGINACIÓN

Implementar paginación real.

No cargar miles de registros al mismo tiempo.

Debe funcionar tanto desde API como desde interfaz.

---

# FAVORITOS

Implementar sistema completo.

Funciones:

- agregar favorito
- eliminar favorito
- listar favoritos

Persistido en base de datos.

---

# WATCHLIST

Implementar:

- Watching
- Completed
- Plan To Watch
- Dropped

Persistido en PostgreSQL.

---

# REVIEWS

Permitir:

- crear review
- editar review
- eliminar review
- mostrar promedio

---

# PANEL ADMINISTRATIVO

Crear sección Admin.

Funciones:

- alta de anime
- edición de anime
- eliminación de anime
- administración de géneros
- administración de estudios

Validaciones obligatorias.

---

# API

Crear endpoints REST.

Ejemplos:

GET /api/anime
GET /api/anime/[id]

POST /api/anime
PUT /api/anime/[id]
DELETE /api/anime/[id]

GET /api/favorites
POST /api/favorites

GET /api/reviews
POST /api/reviews

Implementar validaciones con Zod.

---

# RENDIMIENTO

Aplicar:

- memoización
- lazy loading
- server components cuando corresponda
- optimización de consultas Prisma
- evitar renders innecesarios

---

# UX/UI

Diseño moderno.

Responsive.

Mobile first.

Crear:

- Navbar
- Sidebar
- AnimeCard
- SearchBar
- Filters
- Pagination
- Rating
- EmptyState
- LoadingState

---

# CALIDAD DE CÓDIGO

Eliminar:

- código muerto
- imports sin uso
- duplicación de lógica
- estructuras innecesarias

Mantener código limpio y documentado.

---

# DOCUMENTACIÓN

Generar:

README.md completo.

Debe incluir:

- instalación
- configuración
- variables de entorno
- migraciones
- seed
- ejecución local
- build
- estructura del proyecto

---

# RESULTADO ESPERADO

Entregar el PROYECTO COMPLETO listo para abrir en VS Code y ejecutar inmediatamente.

No entregar únicamente ejemplos.

No entregar pseudocódigo.

No dejar tareas pendientes.

Generar todos los archivos necesarios para una aplicación funcional y profesional.
