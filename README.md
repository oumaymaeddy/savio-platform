# Savio

[![Course service CI](https://github.com/oumaymaeddy/savio-platform/actions/workflows/course-service.yml/badge.svg)](https://github.com/oumaymaeddy/savio-platform/actions/workflows/course-service.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

**Savio** is a study and collaboration platform for French-speaking and bilingual students. Students organize their courses, upload course material (PDF), and will be able to work together in real time: shared notes, document annotations and a shared whiteboard.

> 🚧 **Status: in active development.** Savio is built as microservices, one service at a time. The **course service** and the **document service** are working. The **real-time collaborative workspace** is the next milestone.

## Services

| Service | Responsibility | Stack | Status |
|---|---|---|---|
| [Course service](./savio-course-service) | Courses: create, edit, archive, list | NestJS, PostgreSQL, Drizzle | ✅ Working (tests + CI) |
| [Document service](./savio-document-service) | Upload course PDFs, type and size validation | NestJS, PostgreSQL, Drizzle | ✅ Working (upload) |
| Collaboration service | Real-time shared notes, annotations, whiteboard; conflict-free merging and offline reconnection | NestJS, WebSockets | 🔜 Next |
| Web app | Student interface | Next.js | 🔜 Planned |
| Auth service | Sign-up, login, per-user data | NestJS | 🔜 Planned |

Each service owns its own database and can be developed, tested and run independently.

## The next big challenge: real-time collaboration

Several students editing the same notes at the same time must always end up with the **same content**, and **no edit may be lost**, even when someone disconnects and reconnects. The work is split into milestones:

1. Shared notes with live updates between connected users
2. Reliable merging of simultaneous edits
3. Offline edits and reconnection without data loss
4. Collaborative PDF annotations
5. Shared whiteboard

Success is measured by automated multi-client tests: simulated students make many concurrent edits with disconnections, and every client must converge to identical content with zero lost edits.

## Getting started (course service)

Requirements: Node.js 24+, PostgreSQL (locally or with Docker Compose).

```bash
git clone https://github.com/oumaymaeddy/savio-platform.git
cd savio-platform/savio-course-service
npm install
cp .env.example .env
docker compose up -d      # or point DATABASE_URL to a local PostgreSQL
npm run db:migrate
npm run start:dev
```

The course API runs on `http://localhost:3001`. Each service has its own README.

## Repository structure

```
savio-platform/
├── .github/workflows/        # CI pipelines
├── savio-course-service/     # Course service (NestJS + PostgreSQL)
├── savio-document-service/   # Document service (NestJS + PostgreSQL)
├── LICENSE
└── README.md
```

## Roadmap

- [x] Course service: CRUD, validation, archive/restore, migrations
- [x] Unit tests and CI (GitHub Actions)
- [x] Document service: PDF upload with type and size validation
- [ ] Document service: list, download, delete
- [ ] Real-time collaborative notes (conflict-free merging, offline reconnection)
- [ ] Collaborative PDF annotations
- [ ] Shared whiteboard
- [ ] Web app
- [ ] Auth service

## License

[MIT](./LICENSE)
