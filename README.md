# MERA Talento & Desarrollo

Plataforma de gestión de Talento & Desarrollo para MERA Solutions SA.
Stack: Next.js 14 · PostgreSQL (Supabase) · Prisma · NextAuth v5 · Vercel

---

## Módulos

- **Dashboard** — KPIs y accesos rápidos
- **Coaching** — Sesiones individuales/grupales/seguimiento con compromisos
- **Talleres** — Planificación y registro de asistencia
- **Encuestas** — Constructor de formularios con link público (sin login)
- **Academia** — Cursos con video YouTube, quizzes y certificados PDF
- **Agentes** — Nómina de agentes activos con historial
- **Reportes** — Gráficos de KPIs exportables

---

## Paso a paso para deploy

### 1. Repositorio en GitHub

```bash
# En tu máquina local, descomprimí el ZIP y:
cd mera-talento
git init
git add .
git commit -m "feat: initial MERA Talento app"
git remote add origin https://github.com/TU_USUARIO/mera-talento.git
git push -u origin main
```

---

### 2. Base de datos en Supabase

1. Entrá a [supabase.com](https://supabase.com) → New Project
2. Elegí región: **South America (São Paulo)**
3. Anotá la contraseña del proyecto
4. Ir a **Settings → Database → Connection string**
5. Copiá:
   - **Session mode** (puerto 5432) → `DIRECT_URL`
   - **Transaction mode** (puerto 6543) → `DATABASE_URL` (agregar `?pgbouncer=true` al final)

---

### 3. Variables de entorno locales

```bash
cp .env.example .env.local
# Editá .env.local con tus valores reales
```

---

### 4. Migrar base de datos y seed

```bash
npm install
npx prisma db push
npm run db:seed
```

Esto crea todas las tablas y carga datos de ejemplo.

**Usuarios de prueba:**
- Admin: `eucarina.rodriguez@merasolutions.com` / `mera2024admin`
- Supervisor: `gomez.aylen@merasolutions.com` / `mera2024sup`

> ⚠️ Cambiá las contraseñas después del primer login (o implementá un flujo de cambio de contraseña).

---

### 5. Deploy en Vercel

1. Ir a [vercel.com](https://vercel.com) → New Project
2. Importar el repo de GitHub
3. Framework: **Next.js** (detectado automáticamente)
4. Agregar estas variables de entorno:

```
DATABASE_URL          = (Supabase Transaction mode URL)
DIRECT_URL            = (Supabase Session mode URL)
NEXTAUTH_SECRET       = (generá con: openssl rand -base64 32)
NEXTAUTH_URL          = https://tu-app.vercel.app
RESEND_API_KEY        = re_xxxxx (de resend.com — gratis hasta 3000/mes)
RESEND_FROM           = MERA Talento <talento@merasolutions.com>
NEXT_PUBLIC_APP_URL   = https://tu-app.vercel.app
```

5. Deploy → ¡listo!

---

### 6. Post-deploy: seed en producción

En Vercel → proyecto → Settings → Functions → agregar:
```
npm run db:seed
```
O ejecutar desde local apuntando a la DB de prod (cambiar .env.local temporalmente).

---

## Estructura del proyecto

```
mera-talento/
├── app/
│   ├── (app)/               # Rutas protegidas (sidebar)
│   │   ├── dashboard/
│   │   ├── coaching/
│   │   ├── talleres/
│   │   ├── encuestas/
│   │   ├── academia/
│   │   ├── agentes/
│   │   └── reportes/
│   ├── api/                 # API Routes
│   ├── encuesta/responder/  # Página pública (sin login)
│   └── login/
├── components/
│   └── layout/Sidebar.tsx
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   └── utils.ts
└── prisma/
    ├── schema.prisma
    └── seed.ts
```

---

## Comandos útiles

```bash
npm run dev          # Desarrollo local
npm run build        # Build producción
npm run db:push      # Aplicar schema a la DB
npm run db:studio    # Abrir Prisma Studio (admin visual de la DB)
npm run db:seed      # Cargar datos de ejemplo
```

---

## Credenciales por defecto (cambiar en producción)

| Usuario | Email | Contraseña | Rol |
|---|---|---|---|
| Eucarina Rodriguez | eucarina.rodriguez@merasolutions.com | mera2024admin | Admin |
| Aylen Gomez | gomez.aylen@merasolutions.com | mera2024sup | Supervisor |
| Loureiro | loureiro@merasolutions.com | mera2024sup | Supervisor |

---

## Tecnologías

- [Next.js 14](https://nextjs.org/) — App Router + Server Components
- [Prisma](https://prisma.io/) — ORM type-safe
- [Supabase](https://supabase.com/) — PostgreSQL en la nube
- [NextAuth v5](https://authjs.dev/) — Autenticación
- [Recharts](https://recharts.org/) — Gráficos
- [Resend](https://resend.com/) — Emails transaccionales
- [Vercel](https://vercel.com/) — Deploy

---

Desarrollado para el área de Talento & Desarrollo de MERA Solutions SA.
