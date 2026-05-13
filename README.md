# Finnowell — B2B Business Lending Platform

Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui + Prisma + PostgreSQL + Cloudinary + NextAuth + React Hook Form + Zod.

## Prerequisites

- Node.js 18.18+
- PostgreSQL running locally (or a hosted URL)
- A Cloudinary account

## Setup

```bash
cp .env.example .env
# fill DATABASE_URL, NEXTAUTH_SECRET (openssl rand -base64 32), CLOUDINARY_*
npm install
npx prisma migrate dev --name init
npm run db:seed   # creates an admin@finnowell.com / Admin@123 account
npm run dev
```

Open http://localhost:3000.

## Roles

- BUSINESS — register, complete business profile, apply for loans, upload documents, track status.
- ADMIN — review all applications, change status, view documents.

Default admin from seed: `admin@finnowell.com` / `Admin@123`.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run db:migrate` — run prisma migrations
- `npm run db:studio` — open Prisma Studio
- `npm run db:seed` — seed admin user

## Folder structure

```
prisma/              schema + seed
src/app/             routes, API handlers
src/components/      UI, forms, layout, upload
src/lib/             auth, prisma, cloudinary, utils, validators
src/types/           shared types
```
