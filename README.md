# React + MongoDB (Next.js App Router)

This repo contains a Next.js app in `web/` wired to MongoDB for storing and listing simple items.

## Prerequisites
- Node.js 18+ (Node 22 is fine)
- A MongoDB connection string (Atlas or local)

## Setup
1. Copy `web/.env.local` and set your values:

```
MONGODB_URI="mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority&appName=Cluster0"
MONGODB_DB=appdb
```

2. Install dependencies and run the dev server:

```bash
cd web
npm install
npm run dev
```

Open `http://localhost:3000`.

## What was added
- `src/lib/mongodb.ts`: Shared MongoDB connection helper using the official driver.
- `src/app/api/items/route.ts`: API route with `GET` and `POST` to list/create items.
- `src/app/page.tsx`: Simple UI to add and list items via the API.

## Notes
- The connection string is only read when the API is called, so build works without envs set. You still need `MONGODB_URI` configured at runtime for API requests to succeed.
- Items are stored in the `items` collection of the database set by `MONGODB_DB`.
