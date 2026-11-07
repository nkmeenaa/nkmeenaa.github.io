# Personal portfolio

## Local development

1. Install frontend dependencies:

   ```sh
   cd frontend && npm install
   ```

2. Link the project to Vercel and configure `MONGODB_URI` (and optionally `MONGODB_DB`) in Vercel, or add them to an untracked `frontend/.env.local` file for local development.
3. Run `npx vercel dev` from `frontend` to serve the Vite app and API functions together.

## Deployment

In Vercel Project Settings, set **Root Directory** to `frontend` (not the repository root). Use the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. Keep the `api/` directory inside that project root so Vercel deploys its files as Functions rather than static assets.

Set `MONGODB_URI` as a server-side environment variable in the Vercel project, and optionally set `MONGODB_DB` (defaults to `personal_web`). Do not use a `VITE_` prefix for database credentials: frontend build variables are public. The `/api/portfolio`, `/api/contact`, and `/api/codeforces/:handle` endpoints are implemented as Vercel Functions, so no separately hosted backend is needed.
