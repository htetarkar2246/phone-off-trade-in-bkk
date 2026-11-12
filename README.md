This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Docker

This project uses Node.js 24 LTS (`node:24-alpine`) for both local Docker development and production builds.

### Environment Setup

Copy `.env.example` to `.env` (for Docker Compose / `docker run`) or `.env.local` (for local `npm run dev`) and replace the placeholder values:

```bash
cp .env.example .env
```

#### Build-Time vs. Runtime Environment Variables

- **Build-time variables (`NEXT_PUBLIC_*`)**: Variables prefixed with `NEXT_PUBLIC_` (such as `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_APP_NAME`) are inlined into the client JavaScript bundle during `next build`. In production, changing these values requires rebuilding the Docker image.
- **Runtime variables (server-only)**: Server-side variables (such as `BACKEND_API_URL` and `BACKEND_API_TOKEN`) are read by the Next.js Node.js server at startup/request time and are not exposed to the browser. Never bake Django credentials or other secrets into a Docker image; pass them at runtime using `compose.yaml` (`env_file`) or `docker run --env-file .env`.

### Development (Hot Reload on Port 3001)

`compose.yaml` mounts your working tree into `/app` while keeping container `node_modules` and `.next` in isolated anonymous volumes, and maps container port `3000` to `localhost:3001`.

- **Start development server (detached, rebuilding if needed):**
  ```bash
  docker compose up -d --build
  ```
  Open [http://localhost:3001](http://localhost:3001) in your browser.

- **View logs:**
  ```bash
  docker compose logs -f web
  ```

- **Stop development server:**
  ```bash
  docker compose down
  ```

### Production Build & Run (Standalone Output on Port 3000)

`Dockerfile` builds a multi-stage image using Next.js `output: "standalone"` and runs as the non-root `nextjs` user.

- **Build production image:**
  ```bash
  docker build -t xtrasure-isure-public:prod .
  ```

- **Run production container:**
  ```bash
  docker run -d --name xtrasure-isure-public -p 3000:3000 --env-file .env xtrasure-isure-public:prod
  ```
  *(Omit `--env-file .env` if you have not created a `.env` file yet.)*

- **View production logs:**
  ```bash
  docker logs -f xtrasure-isure-public
  ```

- **Stop and remove production container:**
  ```bash
  docker rm -f xtrasure-isure-public
  ```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
