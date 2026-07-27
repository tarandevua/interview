# Full-Stack Interview Starter

A deliberately small, production-minded starter for a live-coding interview. It
contains a Laravel REST API and a React client for listing and creating events.
Authentication and user management are intentionally out of scope.

## Technology

- Backend: PHP 8.3, Laravel 12, Eloquent, PostgreSQL or SQLite
- Frontend: React 19, TypeScript, Vite, Axios, TanStack Query, React Router
- Quality: Laravel Pint (PSR-12), PHPUnit, ESLint, Prettier, TypeScript

## Folder structure

```text
.
├── backend/
│   ├── app/
│   │   ├── Enums/
│   │   │   └── EventStatus.php
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── Api/
│   │   │   │   │   └── EventController.php
│   │   │   │   └── HealthController.php
│   │   │   ├── Requests/
│   │   │   │   └── StoreEventRequest.php
│   │   │   └── Resources/
│   │   │       ├── EventResource.php
│   │   │       └── HealthResource.php
│   │   ├── Models/
│   │   │   └── Event.php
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
│           ├── Api/
│           │   └── EventControllerTest.php
│           └── HealthTest.php
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   └── events.ts
│   │   ├── components/
│   │   │   ├── CreateEventForm.tsx
│   │   │   └── EventList.tsx
│   │   ├── hooks/
│   │   │   ├── useCreateEvent.ts
│   │   │   ├── useEvents.ts
│   │   │   └── useHealth.ts
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── services/
│   │   │   └── HealthService.ts
│   │   ├── types/
│   │   │   ├── Event.ts
│   │   │   └── Health.ts
│   │   └── utils/
│   │       └── date.ts
│   └── .env.example
└── README.md
```

The empty `Repositories` directory is intentional. It shows where a future
persistence boundary belongs without introducing one before a use case requires
it.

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
the application key, and runs all migrations.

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

### Events

| Method | Endpoint              | Description       |
| ------ | --------------------- | ----------------- |
| GET    | `/api/events`         | List events       |
| POST   | `/api/events`         | Create an event   |
| GET    | `/api/events/{event}` | Retrieve an event |

Create requests accept:

```json
{
  "name": "Technical Interview",
  "starts_at": "2026-08-15T18:30:00+00:00",
  "status": "draft"
}
```

Allowed statuses are `draft`, `published`, and `cancelled`. Successful creation
returns HTTP 201. Validation failures return HTTP 422, and missing events return
HTTP 404.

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

## Frontend behavior

The home page fetches and renders event names, local dates, and statuses. It
provides loading and API-error states and a creation form for all supported
fields. Laravel validation messages are rendered next to their corresponding
inputs. While creation and the subsequent list refetch are running, the form
controls and submit button are disabled.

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

- Controllers coordinate HTTP concerns and use services when a use case warrants
  a separate application layer.
- Services contain use-case logic and remain independent of transport details.
- API resources own response serialization.
- Form requests own authorization and validation for incoming data.
- Repositories should be introduced only when persistence behavior needs a
  boundary beyond Eloquent.
- The Axios instance centralizes API configuration.
- TanStack Query owns remote request state; pages only render query outcomes.

This is intentionally a starting point. Additional domain behavior, repository
boundaries, routes, and UI components should be added only as the interview
exercise requires.
