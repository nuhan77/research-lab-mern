# Smart Lab — Backend API

Node.js / Express / TypeScript / Mongoose (MongoDB Atlas) REST API that powers the
research-lab website. It exposes a **public content API** (the shape the existing
React frontend already consumes) and a **JWT-protected admin API** used by the CMS
panel at `/<site>/admin`.

The frontend falls back to its bundled static data (`frontend/src/data/*`) whenever a
public endpoint is unavailable, so the site never goes blank if the API is down.

---

## 1. Requirements

- Node.js 20+
- A MongoDB database (a free Atlas cluster is used in development)
- The frontend dev server on `http://localhost:5173` (the API's CORS default origin)

## 2. Quick start

```powershell
cd backend
npm install
copy .env.example .env        # then edit MONGODB_URI + JWT_SECRET (see §4)
npm run dev                   # starts on http://localhost:5174 (tsx watch)
```

The server **refuses to start** without `MONGODB_URI` and a real `JWT_SECRET`.

Useful scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the API with hot reload (port 5174) |
| `npm run typecheck` | `tsc --noEmit` — verify the build |
| `npm run clean` | Delete `dist/` |
| `npm run build` | Clean + compile to `dist/` |
| `npm start` | Run the compiled server (`dist/src/server.js`) |
| `npm run seed` | Import the frontend's static content into Mongo (idempotent) |
| `npm run create-admin` | Create an admin account on demand |

To verify the seeded data still matches the frontend's expected JSON shapes:

```powershell
npx tsx scripts/verify-shapes.ts     # prints "ALL SHAPE CHECKS PASSED"
```

## 3. Architecture

```
backend/
├─ src/
│  ├─ server.ts               # entry: env checks, Mongo connect, default-admin bootstrap, listen
│  ├─ app.ts                  # express app (helmet, cors, json, rate limit, routes, error handler)
│  ├─ config/
│  │  ├─ env.ts               # typed process.env + missing-required validation
│  │  └─ db.ts                # mongoose connection
│  ├─ models/                 # one schema per document (10 total)
│  ├─ controllers/
│  │  ├─ auth.ts              # login / logout / me + admin management
│  │  ├─ dashboard.ts         # admin dashboard totals
│  │  ├─ singleDoc.ts         # settings / about / home (public + admin)
│  │  ├─ crud.ts              # generic CRUD factory for slug-identified collections
│  │  ├─ resources.ts         # per-resource config (slug source, ref mapping, cascade cleanup)
│  │  └─ messages             # (inside resources.ts) contact inbox
│  ├─ services/
│  │  ├─ auth.service.ts      # password hashing + JWT sign/verify
│  │  ├─ bootstrap.service.ts # create the first admin from env, if none exists
│  │  └─ refs.ts              # slug ⇄ ObjectId ref mapping + referential cleanup
│  ├─ middleware/             # requireAuth (JWT), validate (zod), central error handler
│  ├─ validation/schemas.ts   # zod schemas for every write endpoint
│  ├─ utils/                  # errors, resolve (by slug), serialize, slugify
│  └─ routes/index.ts         # all routes mounted under /api
└─ scripts/
   ├─ seed.ts                 # idempotent import of frontend/src/data/*
   ├─ create-admin.ts         # add an admin account
   └─ verify-shapes.ts       # assert API output keys match the static data files
```

### Core design decisions

- **Slug-stable identifiers.** Every public collection is keyed by an immutable
  `slug` that mirrors the frontend's static `id`s (`member-1`, `project-1`, …).
  Slugs never change; updates are full-document upserts.
- **Public vs admin serializers.** `utils/serialize.ts` emits the *exact* JSON shape
  the frontend expects. Public mode returns those shapes only; admin mode adds
  `_id`, `ordering` and `isPublished` so the CMS can manage drafts.
- **Relations are slug strings** in the public payload (e.g. a project's
  `teamMembers` is an array of person slugs) and **ObjectId refs** in the
  database. `services/refs.ts` converts between the two and enforces that a
  referenced slug exists (unknown refs → 400). Deleting a document cascades
  cleanup of inbound references.
- **`project.supervisor`** is serialized to the supervisor's **name** (the
  frontend expects a name); other refs are serialized to slugs.
- **Draft / published model.** Each content document has `isPublished`. Public
  list/get endpoints only return published docs; admin endpoints see everything.

## 4. Configuration (environment)

All values come from `backend/.env` (loaded by `dotenv`). The server validates
required values at boot and exits with a clear message if any are missing.

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | no | `5174` | HTTP port |
| `NODE_ENV` | no | `development` | `development` / `production` / `test` |
| `MONGODB_URI` | **yes** | — | Full MongoDB/Atlas connection string. The only way the app reaches Mongo. |
| `JWT_SECRET` | **yes** | — | Long random string for signing admin JWTs. Must not be the placeholder. |
| `JWT_EXPIRES_IN` | no | `12h` | Admin token lifetime |
| `CORS_ORIGINS` | no | `http://localhost:5173` | Comma-separated allowed origins |
| `DEFAULT_ADMIN_NAME` | no | — | See §6 (first-admin bootstrap) |
| `DEFAULT_ADMIN_EMAIL` | no | — | See §6 |
| `DEFAULT_ADMIN_PASSWORD` | no | — | See §6 |
| `ADMIN_SESSION` | no | `local` | Reserved for future session store |

> **Never commit** `backend/.env`. `.env.example` documents the variables and ships
> with placeholder values only.

## 5. API reference

Base path: `http://localhost:5174/api` (in dev the Vite proxy forwards `/api/*`
to the backend, so the frontend simply calls `/api/...`).

All responses are JSON. Errors use a consistent envelope:
`{ "error": { "message", "code", "details?" } }` with an appropriate HTTP status.

### Health
- `GET /health` → `{ ok, service, time }`

### Public content (no auth)

| Method & path | Returns |
| --- | --- |
| `GET /settings` | Published site settings (404 if none → frontend uses static) |
| `GET /about` | Published about content |
| `GET /home` | Published home content |
| `GET /research-areas` / `GET /research-areas/:slug` | Published areas |
| `GET /projects` / `GET /projects/:slug` | Published projects |
| `GET /publications` / `GET /publications/:slug` | Published publications |
| `GET /people` / `GET /people/:slug` | Published people |
| `GET /news` / `GET /news/:slug` | Published news (resolved by slug, not by `code`) |
| `POST /contact` | Stores a contact message → `{ ok, id }` (rate-limited) |

### Admin (JWT required: `Authorization: Bearer <token>`)

| Method & path | Purpose |
| --- | --- |
| `POST /auth/login` | `{ email, password }` → `{ token, admin }` (rate-limited) |
| `POST /auth/logout` | Logout hook |
| `GET /admin/me` | The authenticated admin |
| `GET /admin/dashboard` | Totals: `{ people, projects, publications, researchAreas, news, messages }` |
| `GET /admin/<collection>` | All docs (drafts + published), incl. `_id`/`ordering`/`isPublished` |
| `POST /admin/<collection>` | Create (a new slug is generated if omitted; drafts by default) |
| `GET /admin/<collection>/:slug` | One doc |
| `PUT /admin/<collection>/:slug` | Full update (slug cannot change) |
| `PATCH /admin/<collection>/:slug/publish` | `{ isPublished }` toggle |
| `DELETE /admin/<collection>/:slug` | Delete + cascade-clean inbound refs |
| `GET /admin/settings` · `PUT /admin/settings` | Single-doc upsert (about & home likewise) |
| `GET /admin/messages` · `PATCH /admin/messages/:id` · `DELETE /admin/messages/:id` | Contact inbox |
| `GET /admin/admins` · `POST /admin/admins` · `PATCH /admin/admins/:id` · `DELETE /admin/admins/:id` | Admin management (create/delete/role changes require `superadmin`) |

`<collection>` ∈ `people`, `projects`, `publications`, `research-areas`, `news`.

**Rate limits:** global 600 / 15 min; login 20 / 15 min; contact 8 / 15 min.

### Example

```powershell
# Login
$login = Invoke-RestMethod -Method Post `
  -Uri http://localhost:5174/api/auth/login `
  -ContentType "application/json" `
  -Body '{"email":"test@gmail.com","password":"test-test"}'
$token = $login.token

# List all people (incl. drafts)
Invoke-RestMethod -Uri http://localhost:5174/api/admin/people `
  -Headers @{ Authorization = "Bearer $token" }
```

## 6. First admin

The default admin is **created automatically on boot** only when *no* admin exists
yet, using the `DEFAULT_ADMIN_*` env vars. In development that is:

- Name: `Dr. Jalal Uddin` · Email: `test@gmail.com` · Password: `test-test`
- Role: `superadmin`

To create additional admins after the first one exists, use the script:

```powershell
npm run create-admin          # prompts for name / email / password / role
```

or the CMS: `/admin` → **Admins** → *New Admin* (requires a `superadmin` session).

> Rotate the default credentials before any non-local deployment, and remove
> `DEFAULT_ADMIN_*` from production env so a stray admin can't be re-created.

## 7. Data model (schemata)

| Model | Collection | Notes |
| --- | --- | --- |
| `Admin` | `admins` | bcrypt-hashed password, `role` ∈ `admin`/`superadmin`, `isActive`, `lastLoginAt` |
| `TeamMember` | `teammembers` | Person; refs `supervisor` + `supervisedStudents` (ObjectId) |
| `Project` | `projects` | Refs `supervisor`, `teamMembers[]`, `publications[]` |
| `Publication` | `publications` | `researchArea` / `projectId` stored as **slug strings** |
| `ResearchArea` | `researchareas` | Refs `teamMembers[]`, `relatedProjects[]`, `relatedPublications[]` |
| `Announcement` | `announcements` | News; `code` + `slug` are distinct; related-ref slug arrays |
| `SiteSettings` | `sitesettings` | Single doc (upsert) |
| `About` | `about` | Single doc (upsert) |
| `HomeContent` | `homecontent` | Single doc (upsert) |
| `ContactMessage` | `contactmessages` | Inbox from `POST /contact`; `isRead` / `readAt` |

All content collections share `slug` (unique, immutable), `ordering` and
`isPublished`. Ref integrity is maintained by `services/refs.ts`
(`map*Refs` on write, `cleanupOn*Delete` on delete).

## 7b. Deploying the backend

Requires **Node.js 20+**. `sharp` ships prebuilt binaries for Linux/macOS/Windows
(the lockfile includes them), so no system image libraries are needed.

```bash
npm ci
npm run build      # clean + tsc → dist/
NODE_ENV=production npm start   # node dist/src/server.js
```

**Production environment variables** (set in the hosting dashboard, never commit `.env`):

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random string |
| `CORS_ORIGINS` | Comma-separated deployed frontend origin(s), e.g. `https://your-site.vercel.app` |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Required for admin image uploads |
| `CLOUDINARY_PROJECT_FOLDER` | Optional folder name (default `research-lab`) |
| `PORT` | Usually injected by the host; otherwise defaults to `5174` |

Deployment notes:

- **Health check:** `GET /api/health` → `{ ok: true, service: "research-lab-api", time }`.
- **Proxy:** when `NODE_ENV=production`, `trust proxy` is enabled so rate limiting
  uses the real client IP behind Render/Railway/Nginx-style proxies.
- **CORS:** production requests are only allowed from `CORS_ORIGINS`.
- **Admin bootstrap:** `DEFAULT_ADMIN_*` only creates the first admin when none
  exists. Remove those variables in production after your admin account exists
  and rotate the password.
- **Seeding** uses `tsx` (a devDependency). Run `npm run seed` locally against
  the production `MONGODB_URI` (or with dev dependencies installed) before
  relying on the database; migrations/ref sync also run automatically on boot.
- **Uploads:** admin image uploads are converted server-side to WebP
  (max 1920px, quality 80) before Cloudinary; Cloudinary `allowed_formats`
  is restricted to `webp`.

## 8. Test results & known limitations

**Verified (dev, against Atlas):**

- `GET /health` and every public list/single endpoint return the expected shapes.
- `POST /auth/login` → 200 + JWT; `GET /admin/me` + `/admin/dashboard` with the token;
  admin routes → 401 without it.
- Seeded counts match: 12 people, 8 projects, 10 publications, 7 areas, 8 news.
- Draft → publish → delete cycle: a newly created draft is **excluded** from the
  public list, appears in the admin list, becomes public after the publish toggle,
  and disappears after delete.
- `scripts/verify-shapes.ts` → **ALL SHAPE CHECKS PASSED** (API keys ⊇ static keys).
- Browser: public `/people` issues `GET /api/people`; the `/admin` panel logs in,
  shows live dashboard totals, and news save resolves by slug (not by `code`).

**Limitations / caveats:**

- Public `single` endpoints return 404 when no published doc exists (by design) —
  the frontend then serves its bundled static data.
- `project.supervisor` is matched to a person by **name** when converting the
  admin form back to a slug; if a supervisor's name no longer matches any person
  slug, the save reports the unknown ref (400) rather than guessing.
- The `verify-shapes` script runs under `tsx` only; it is excluded from `tsc` builds.
- Admin image uploads go through `POST /api/admin/uploads/image` (multer → `sharp`
  WebP conversion → Cloudinary). Image fields store the returned HTTPS URL.
- The dev `tsx` server does **not** hot-reload — restart it after backend edits.
