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

The application has two projects: `client` (Next.js) and `server` (Express). It also needs the original PostgreSQL schema and seed data, Cloudinary for image uploads, and Resend for password recovery.

1. Copy `server/.env.example` to `server/.env` and fill in the database, JWT, Cloudinary, and email values.
2. Copy `client/.env.example` to `client/.env.local`.
3. Run `npm ci` in both `server` and `client`.
4. Start the API with `npm run dev` from `server`, then start the web app with `npm run dev` from `client`.

The client requests `/pinterest-clon-api` on its own origin. Next.js forwards those requests to `API_ORIGIN`, so login cookies remain on the same browser origin.

## Deploy on Vercel

Create **two Vercel projects** from this repository, with Root Directory `server` and `client` respectively. Vercel supports Express apps from `app.js` and separate projects in a monorepo.

- Server environment: `DATABASE_URL`, `SECRETKEY`, `RESEND_API_KEY`, `EMAIL_ADDRESS`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and `FRONTEND_ORIGIN` (the full public URL of the client).
- Client environment: `API_ORIGIN` (the full public URL of the server, without the API path).

Deploy the server first, set `API_ORIGIN` on the client, then deploy the client. Update `FRONTEND_ORIGIN` on the server once the client URL is known. Use the original PostgreSQL schema and seed data before testing registration, search, pins, or boards. The repository does not include a database migration or dump.

The API stores uploads temporarily and sends images to Cloudinary. Standard Vercel Functions have a 4.5 MB request body limit, so larger images need a direct upload flow or a smaller file size.
