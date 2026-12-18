# Savio – Document Service

REST API that lets students upload course material (PDF) to a course in **Savio**.
Each service in Savio owns its own database.

## Features

- Upload a PDF to a course: `POST /courses/:courseId/documents` (multipart field `file`, optional `title`)
- Checks the real file type (PDF magic number) and a 20 MB size limit
- Stores the file on disk under a unique name and its metadata in PostgreSQL
- Health check: `GET /` returns the database time

## Getting started

```bash
npm install
cp .env.example .env      # then set USER and PASSWORD
docker compose up -d      # or use a local PostgreSQL
npm run db:migrate
npm run start:dev
```

The service runs on `http://localhost:3003`.

## Tech stack

NestJS, TypeScript, PostgreSQL, Drizzle ORM, Multer, Jest.
