# Fullstack Pokédex Assessment

A fullstack Pokédex application built with **Laravel 12** (API backend) and **Next.js 16** (frontend). The backend acts as a proxy for [PokéAPI](https://pokeapi.co), adding a **7-day Redis cache** layer to minimize upstream requests. The frontend delivers an infinite-scroll Pokédex with real-time search and detailed Pokémon pages.

## Live Demo

| Service  | URL |
|----------|-----|
| Frontend | https://pokedex.dafahan.dev |
| Backend API | https://api-pokedex.dafahan.dev |
| API Docs (Swagger) | https://api-pokedex.dafahan.dev/api/documentation |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | PHP 8.2, Laravel 12, L5-Swagger |
| Frontend | Next.js 16, React 19, TypeScript 5, Tailwind CSS v4 |
| Cache | Redis (7-day TTL per endpoint) |
| Database | SQLite (Laravel internals only) |

---

## Project Structure

```
fullstack-pokedex-assessment/
├── backend/          # Laravel 12 API
├── frontend/         # Next.js 16 App
├── k8s/              # Kubernetes manifests
├── docker-compose.yml
└── deploy.sh
```

---

## Prerequisites

Make sure the following are installed on your machine:

- **PHP** >= 8.2 + extensions: `pdo_sqlite`, `mbstring`, `xml`, `zip`, `bcmath`
- **Composer** >= 2
- **Node.js** >= 20
- **npm** >= 10
- **Redis** (optional — falls back to file cache if not running)

---

## Manual Setup (Local Development)

### 1. Clone the Repository

```bash
git clone <repo-url>
cd fullstack-pokedex-assessment
```

---

### 2. Backend Setup

```bash
cd backend
```

**Install dependencies**

```bash
composer install
```

**Configure environment**

```bash
cp .env.example .env
php artisan key:generate
```

**Create the SQLite file**

Laravel requires the SQLite file to exist on startup even though this app doesn't use any database tables — all caching goes through Redis.

```bash
touch database/database.sqlite
```

**Configure cache (optional — Redis)**

By default the `.env.example` uses `CACHE_STORE=redis`. If you don't have Redis running locally, switch to file cache:

```env
# backend/.env
CACHE_STORE=file
```

If you do have Redis running:

```env
CACHE_STORE=redis
CACHE_PREFIX=pokedex
REDIS_CLIENT=phpredis     # or predis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
```

**Start the backend server**

```bash
php artisan serve
# Listening on http://localhost:8000
```

---

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

**Install dependencies**

```bash
npm install
```

**Configure environment**

```bash
cp .env.example .env.local    # if .env.example exists, otherwise create manually
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

**Start the frontend dev server**

```bash
npm run dev
# Listening on http://localhost:3000
```

---

### 4. Open the App

| URL | Description |
|-----|-------------|
| http://localhost:3000 | Pokédex homepage (infinite scroll + search) |
| http://localhost:3000/pokemon/charizard | Example detail page |
| http://localhost:8000/api/documentation | Swagger UI |

---

## API Reference

The full interactive API documentation (Swagger UI) is available at:

**https://api-pokedex.dafahan.dev/api/documentation**

Or locally at **http://localhost:8000/api/documentation** when the backend is running.

---

### Quick Reference

Base URL: `https://api-pokedex.dafahan.dev/api/v1` (or `http://localhost:8000/api/v1`)

All responses are JSON. All endpoints are cached for **7 days** via Redis.

#### Pokémon

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pokemon` | Paginated Pokémon list with sprites, types, and stats |
| GET | `/pokemon/{id}` | Full detail for a single Pokémon (by ID or name) |

**GET `/pokemon`**

Query params:

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `limit` | integer | `20` | Results per page (max 100) |
| `offset` | integer | `0` | Number of results to skip |

Example:
```
GET /api/v1/pokemon?limit=20&offset=0
```

Response:
```json
{
  "count": 1302,
  "next": "http://localhost:8000/api/v1/pokemon?limit=20&offset=20",
  "previous": null,
  "results": [
    {
      "id": 1,
      "name": "bulbasaur",
      "height": 7,
      "weight": 69,
      "sprites": {
        "front_default": "https://...",
        "official_artwork": "https://..."
      },
      "types": [
        { "slot": 1, "name": "grass" },
        { "slot": 2, "name": "poison" }
      ]
    }
  ]
}
```

**GET `/pokemon/{id}`**

`id` can be a numeric ID or a name string.

Example:
```
GET /api/v1/pokemon/charizard
GET /api/v1/pokemon/6
```

Response adds these fields on top of the list shape:

```json
{
  "id": 6,
  "name": "charizard",
  "base_experience": 240,
  "height": 17,
  "weight": 905,
  "description": "Spits fire that is hot enough to melt boulders...",
  "category": "Flame Pokémon",
  "moves_count": 96,
  "sprites": { ... },
  "types": [ ... ],
  "stats": [
    { "name": "hp",      "base_stat": 78, "effort": 0 },
    { "name": "attack",  "base_stat": 84, "effort": 0 },
    { "name": "defense", "base_stat": 78, "effort": 0 },
    { "name": "special-attack",  "base_stat": 109, "effort": 3 },
    { "name": "special-defense", "base_stat": 85,  "effort": 0 },
    { "name": "speed",   "base_stat": 100, "effort": 0 }
  ],
  "abilities": [
    { "slot": 1, "name": "blaze",       "is_hidden": false },
    { "slot": 3, "name": "solar-power", "is_hidden": true }
  ]
}
```

---

#### Types

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/types` | List all Pokémon types |
| GET | `/types/{id}` | Detail for a type including damage relations |

Example:
```
GET /api/v1/types/fire
```

---

### Error Responses

| Status | Meaning |
|--------|---------|
| `404` | Pokémon or type not found |
| `422` | Validation error (invalid query params) |
| `502` | Upstream PokéAPI is unreachable |

---

## Caching

Responses are cached in Redis with a **7-day TTL** keyed by endpoint + params.
On a cache miss, the backend fetches from [pokeapi.co](https://pokeapi.co) — Pokémon list uses `Http::pool()` to fetch all detail pages in parallel, and the detail endpoint fetches `/pokemon/{id}` and `/pokemon-species/{id}` in parallel to include the description and category.

To flush the cache locally:

```bash
php artisan cache:clear
```
