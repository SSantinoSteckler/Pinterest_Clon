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

1. Create a Supabase project. Run the SQL files in `supabase/migrations` in filename order using Supabase SQL Editor or the Supabase CLI. If the database is already initialized, run only migrations that have not been applied, including `20261215120000_google_oauth.sql` for Google sign-in.
2. Copy `server/.env.example` to `server/.env`. Set `DATABASE_URL` to the Supabase Postgres connection string, preferably the **shared transaction pooler** for Vercel. Use the database password from your Supabase project. Keep this URL on the server only. The app uses its own Express authentication, so it does not require a Supabase anon key or Supabase Auth.
3. Set `SUPABASE_URL` and the server-only `SUPABASE_SECRET_KEY` in `server/.env` for image uploads. Set the JWT and email values there too. Copy `client/.env.example` to `client/.env.local`.
4. Run `npm ci` in both `server` and `client`.
5. Start the API with `npm run dev` from `server`, then start the web app with `npm run dev` from `client`.

To populate the portfolio preview, run `node ../supabase/seed-demo.mjs` from `server` after `npm ci`. It creates 24 fictional profiles, 360 pins, 48 boards, comments, likes, saves, and follows. It replaces only the previous demo accounts and can be rerun. Add `--dry-run` to validate with a rolled-back transaction. Add `--reset-all` only when you intend to remove every existing account and its related content before seeding.

The client requests `/pinterest-clon-api` on its own origin. Next.js forwards those requests to `API_ORIGIN`, so login cookies remain on the same browser origin.

### Google sign-in

Google login and registration use the existing Express session and PostgreSQL user table. Supabase Auth does not need to be enabled.

1. In Google Cloud Console, configure the OAuth consent screen and create an OAuth client of type **Web application**. Add `http://localhost:3000` as an authorized JavaScript origin and `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI. If the consent screen is in testing mode, add the Google accounts that will test the app.
2. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `server/.env`, and keep `FRONTEND_ORIGIN=http://localhost:3000`. Restart the API.
3. For the deployed app, add `https://YOUR_FRONTEND_DOMAIN/api/auth/callback/google` as another authorized redirect URI in the same Google OAuth client. Set `FRONTEND_ORIGIN=https://YOUR_FRONTEND_DOMAIN` and the two Google credentials in the server project on Vercel. Use a stable frontend domain; each different preview domain needs its own authorized redirect URI.

The Google callback goes through the frontend domain and Next.js API rewrite. Keep the client secret on the server only. New Google accounts are redirected to `/auth/complete-profile` to provide birthdate, gender, country, and language before using the app. An existing Gmail or Google Workspace account with the same verified email is linked to its Google identity and retains its pins and boards. For another email domain, an existing account must keep using its password; Google does not guarantee ongoing ownership of third-party email addresses.

## Deploy on Vercel

Create **two Vercel projects** from this repository, with Root Directory `server` and `client` respectively. Vercel supports Express apps from `app.js` and separate projects in a monorepo.

- Server environment: `DATABASE_URL`, `SECRETKEY`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `EMAIL_ADDRESS`, `FRONTEND_ORIGIN` (the full public URL of the client), `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET`.
- Client environment: `API_ORIGIN` (the full public URL of the server, without the API path).

Apply the migrations and optional seed before deploying. Deploy the server first, set `API_ORIGIN` on the client, then deploy the client. Update `FRONTEND_ORIGIN` on the server once the client URL is known.

The migrations create all tables used by the current API, enable the `pg_trgm` extension used by search, and add the pin deletion function. Row level security is enabled without public policies because the browser accesses data through Express; the database connection must use the server-side Postgres credentials. Never expose `DATABASE_URL` to the client.

The API stores uploads temporarily and sends images to Supabase Storage. Standard Vercel Functions have a 4.5 MB request body limit; this app limits images to 4 MB.
