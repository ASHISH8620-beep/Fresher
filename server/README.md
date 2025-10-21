# React + MongoDB Backend

This directory provides a production-safe Express API connected to MongoDB via Mongoose, designed for data integrity.

## Features
- Express with Helmet, CORS, compression, structured logging
- Mongoose with majority write concern, retryable connection
- Transactions helper for atomic writes
- Schema validation (Zod) and Mongoose validations
- Docker Compose for a single-node replica set suitable for local dev/testing
- Optional index synchronization on startup

## Quickstart
1. Copy `.env.example` to `.env` and adjust if needed.
2. Start Mongo via Docker:
   ```bash
   docker compose up -d
   ```
3. Install and run API:
   ```bash
   cd server
   npm install
   npm run dev
   ```
4. Test endpoints:
   ```bash
   curl http://localhost:4000/health
   curl -X POST http://localhost:4000/api/items -H 'Content-Type: application/json' -d '{"name":"Sample","priceCents":1234,"sku":"SKU-1"}'
   ```

## Env
- `MONGODB_URI` should include `replicaSet=rs0` and credentials
- `SYNC_INDEXES=true` to force index build on startup

## Notes
- For production, run a proper multi-node replica set and configure backups (e.g., `mongodump` or cloud provider snapshots). Ensure appropriate `w: majority` and `readConcern` settings.
