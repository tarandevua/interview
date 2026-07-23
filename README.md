# Full-Stack Interview Starter

A deliberately small, production-minded starter for a live-coding interview. It
contains a Laravel REST API and a React client, with one health-check flow and no
domain solution, authentication, users, or CRUD.

## Technology

- Backend: PHP 8.3, Laravel 12, Eloquent, PostgreSQL or SQLite
- Frontend: React 19, TypeScript, Vite, Axios, TanStack Query, React Router
- Quality: Laravel Pint (PSR-12), PHPUnit, ESLint, Prettier, TypeScript

## Folder structure

```text
.
├── backend/
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── HealthController.php
│   │   │   ├── Requests/
│   │   │   └── Resources/
│   │   │       └── HealthResource.php
│   │   ├── Models/
│   │   ├── Repositories/
│   │   └── Services/
│   │       └── HealthService.php
│   ├── config/
│   │   └── cors.php
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   ├── api.php
│   │   └── web.php
│   └── tests/
│       └── Feature/
│           └── HealthTest.php
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── ApiClient.ts
│   │   ├── components/
│   │   ├── hooks/
│   │   │   └── useHealth.ts
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── services/
│   │   │   └── HealthService.ts
│   │   ├── types/
│   │   │   └── Health.ts
│   │   └── utils/
│   └── .env.example
└── README.md
```

The empty `Models`, `Repositories`, `Requests`, `components`, and `utils`
directories are intentional. They show where interview code belongs without
introducing abstractions before a use case requires them.

## Prerequisites

- PHP 8.3 or newer with PDO SQLite or PDO PostgreSQL
- Composer 2
- Node.js 22 or newer
- npm 10 or newer
- PostgreSQL 16+ when PostgreSQL is preferred

## Installation

Clone the repository, then install each application independently.

### Backend

The zero-configuration path uses SQLite:

```bash
cd backend
composer install
composer run setup
```

`composer run setup` creates `.env`, creates the local SQLite database, generates
the application key, and runs the framework infrastructure migrations.

To use PostgreSQL instead, create the database, copy the environment file, and
set the standard Laravel database variables before migrating:

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

```dotenv
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=interview_starter
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

```bash
php artisan migrate
```

No PHP code or migration changes are needed when switching between PostgreSQL
and SQLite.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
```

The frontend environment file contains:

```dotenv
VITE_API_URL=http://localhost:8000
```

## Running the applications

Start the backend in one terminal:

```bash
cd backend
php artisan serve
```

Start the frontend in a second terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

The backend allows the local Vite origin through CORS. Additional origins can be
provided as a comma-separated `CORS_ALLOWED_ORIGINS` value.

## API

### `GET /api/health`

Request:

```bash
curl http://localhost:8000/api/health
```

Expected response:

```json
{
  "status": "ok",
  "framework": "Laravel",
  "version": "12"
}
```

The frontend initially displays:

```text
Loading...
```

If the request fails, it displays:

```text
Error
```

When the request succeeds, it displays:

```json
{
  "status": "ok"
}
```

## Quality checks

Backend:

```bash
cd backend
composer test
./vendor/bin/pint --test
```

Frontend:

```bash
cd frontend
npm run lint
npm run typecheck
npm run format:check
npm run build
```

## Architecture notes

- Controllers translate HTTP concerns and delegate to services.
- Services contain use-case logic and remain independent of transport details.
- API resources own response serialization.
- Form requests should be introduced when an endpoint accepts input.
- Repositories should be introduced only when persistence behavior needs a
  boundary beyond Eloquent.
- The Axios instance centralizes API configuration.
- TanStack Query owns remote request state; pages only render query outcomes.

This is intentionally a starting point. Domain models, repositories, form
requests, migrations, routes, and UI components should be added during the
interview as the exercise requires.
