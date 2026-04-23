# 🧱 Lakehouse Academy — Databricks para Data Engineers

Curso completo de Databricks en español construido como LMS con Next.js 15, React 19 y Tailwind CSS.

**9 módulos · 52 lecciones · ~58 horas de contenido**
Cubre: Spark, Delta Lake, Unity Catalog, Lakeflow con CDC/SCD2, Workflows, DABs, Vector Search y GenAI.

## 🚀 Desarrollo local

Requisitos: **Node.js 18.17+** y npm.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## 📦 Build de producción

```bash
npm run build
npm start
```

## ☁️ Despliegue en Vercel

### Opción 1 — Desde la web (más simple)

1. Sube este repositorio a GitHub (ver sección siguiente).
2. Entra a [vercel.com](https://vercel.com) y autentica con GitHub.
3. Click en **Add New → Project**.
4. Importa el repositorio `databricks-course`.
5. Vercel autodetecta Next.js — no cambies nada. Click **Deploy**.
6. En ~90 segundos tienes la URL pública `https://databricks-course-xxx.vercel.app`.

### Opción 2 — Desde la terminal

```bash
npm install -g vercel
vercel
```

Sigue las instrucciones. El primer `vercel` crea el proyecto; los siguientes despliegan a producción con `vercel --prod`.

## 📂 Estructura del proyecto

```
databricks-course/
├── app/
│   ├── globals.css        # Estilos globales + fuentes
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Página principal
├── components/
│   └── CourseApp.jsx      # App completa (curso, lecciones, gamificación)
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## 🧠 Cómo funciona la persistencia

El progreso del usuario (XP, racha, lecciones completadas, achievements) se guarda en `localStorage` del navegador bajo la clave `db_course_state`. Es por cliente — cada navegador tiene su propio progreso.

Si quieres persistencia multi-dispositivo, considera añadir:
- **Vercel Postgres** o **Neon** con Prisma
- **Clerk** o **Auth.js** para autenticación
- API routes en `app/api/` para sync

## 📚 Contenido del curso

1. **Fundamentos del Lakehouse** (3h)
2. **Apache Spark & PySpark Esencial** (6h)
3. **Delta Lake, el Corazón del Lakehouse** (5h)
4. **Arquitectura Medallion** (4h)
5. **Ingesta de Datos** (4h)
6. **Pipelines Declarativos + Streaming & CDC** (8h)
7. **Governance con Unity Catalog** (4h)
8. **Producción, Performance & CI/CD** (9h)
9. **Databricks para IA y GenAI en Producción** (5h)

## 📝 Licencia

MIT — úsalo como quieras.
