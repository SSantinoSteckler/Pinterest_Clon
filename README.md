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

All current deployment work must reach the branch Vercel uses for Production (normally `main`). Merge the project PR before publishing the production URL, or select its branch for a temporary Preview deployment.

1. Import this GitHub repository into Vercel as an **Express** project with Root Directory `server`. Add `DATABASE_URL`, `SECRETKEY`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET` in Project Settings > Environment Variables. Set `RESEND_API_KEY` and `EMAIL_ADDRESS` for password recovery. Use the Supabase transaction pooler connection string for `DATABASE_URL`. Deploy, then check `https://YOUR_API_DOMAIN/pinterest-clon-api/hello-world`.
2. Import the same repository again as a **Next.js** project with Root Directory `client`. Set `API_ORIGIN=https://YOUR_API_DOMAIN` without a trailing API path. Deploy the client.
3. Set `FRONTEND_ORIGIN=https://YOUR_CLIENT_DOMAIN` on the server project and redeploy it. Add `https://YOUR_CLIENT_DOMAIN` as an authorized JavaScript origin and `https://YOUR_CLIENT_DOMAIN/api/auth/callback/google` as an authorized redirect URI in the Google OAuth client. Google requires an exact redirect URI match.
4. Check the feed, sign-up/sign-in, Google sign-in, pin uploads, boards, and search on the client URL. When adding or changing an environment variable in Vercel, redeploy the affected project. Use the stable production client domain for the portfolio link.

The client only needs `API_ORIGIN`. Keep database, Supabase secret, Google client secret, and email credentials on the server project. The existing Supabase migrations and portfolio seed were already applied to the connected database; a new Supabase project would need them applied again.

The migrations create all tables used by the current API, enable the `pg_trgm` extension used by search, and add the pin deletion function. Row level security is enabled without public policies because the browser accesses data through Express; the database connection must use the server-side Postgres credentials. Never expose `DATABASE_URL` to the client.

The API stores uploads temporarily and sends images to Supabase Storage. Standard Vercel Functions have a 4.5 MB request body limit; this app limits images to 4 MB.
