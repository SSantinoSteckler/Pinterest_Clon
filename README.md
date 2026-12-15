# Pinterest Clone

A fully functional Pinterest clone with a modern tech stack and clean, responsive UI. Users can create pins, organize them into boards, upload images, search content, and more.

## Tech Stack

### Frontend

- **React**
- **Next.js**
- **TypeScript**
- **JavaScript**
- **Tailwind CSS**
- **Zustand** – state management
- **React Hook Form** – form handling
- **Zod** – schema validation

The frontend data flow is described in [client/ARCHITECTURE.md](client/ARCHITECTURE.md).

### Backend

- **MVC Pattern** – frontend structured following Model-View-Controller principles
- **Node.js**
- **PostgreSQL**

## Features

- User authentication
- Pin creation and editing
- Board management
- Image upload
- Search functionality
- Infinite scroll
- Responsive design

## Run locally

The application has two projects: `client` (Next.js) and `server` (Express). Its PostgreSQL schema, catalog data, and Storage bucket are in `supabase/migrations`. Supabase Storage handles image uploads. Resend handles password recovery emails.

1. Create a Supabase project. Run the SQL files in `supabase/migrations` in filename order using Supabase SQL Editor or the Supabase CLI. If you already ran the first two migrations, run only `20261214180200_storage.sql`. Optionally run `supabase/seed.sql` afterward to populate the public preview with eight sample pins and three boards. The seed is safe to rerun.
2. Copy `server/.env.example` to `server/.env`. Set `DATABASE_URL` to the Supabase Postgres connection string, preferably the **shared transaction pooler** for Vercel. Use the database password from your Supabase project. Keep this URL on the server only. The app uses its own Express authentication, so it does not require a Supabase anon key or Supabase Auth.
3. Set `SUPABASE_URL` and the server-only `SUPABASE_SECRET_KEY` in `server/.env` for image uploads. Set the JWT and email values there too. Copy `client/.env.example` to `client/.env.local`.
4. Run `npm ci` in both `server` and `client`.
5. Start the API with `npm run dev` from `server`, then start the web app with `npm run dev` from `client`.

The client requests `/pinterest-clon-api` on its own origin. Next.js forwards those requests to `API_ORIGIN`, so login cookies remain on the same browser origin.

## Deploy on Vercel

Create **two Vercel projects** from this repository, with Root Directory `server` and `client` respectively. Vercel supports Express apps from `app.js` and separate projects in a monorepo.

- Server environment: `DATABASE_URL`, `SECRETKEY`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `EMAIL_ADDRESS`, and `FRONTEND_ORIGIN` (the full public URL of the client).
- Client environment: `API_ORIGIN` (the full public URL of the server, without the API path).

Apply the migrations and optional seed before deploying. Deploy the server first, set `API_ORIGIN` on the client, then deploy the client. Update `FRONTEND_ORIGIN` on the server once the client URL is known.

The migrations create all tables used by the current API, enable the `pg_trgm` extension used by search, and add the pin deletion function. Row level security is enabled without public policies because the browser accesses data through Express; the database connection must use the server-side Postgres credentials. Never expose `DATABASE_URL` to the client.

The API stores uploads temporarily and sends images to Supabase Storage. Standard Vercel Functions have a 4.5 MB request body limit; this app limits images to 4 MB.
