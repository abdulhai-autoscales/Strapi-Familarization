# Strapi Familiarization Lab

A hands-on Strapi 5 exploration project built during onboarding at AutoScale Ventures. This project demonstrates content modeling, REST API generation, role-based permissions, and lifecycle hooks.

## Tech Stack

- **Strapi** 5.38.0 (Community Edition)
- **Node.js** v22.22.1
- **Database** SQLite (better-sqlite3) for local development
- **Package Manager** npm

## Prerequisites

- [Node.js](https://nodejs.org/) v18–v22 (Strapi 5 does not support Node v24+)
- [nvm](https://github.com/coreybutler/nvm-windows) recommended for managing Node versions
- Git

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/abdulhai-autoscales/Strapi-Familarization.git
cd Strapi-Familarization

# 2. Switch to a compatible Node version (if needed)
nvm use 22

# 3. Install dependencies
npm install

# 4. Start the development server
npm run develop
```

The admin panel will be available at `http://localhost:1337/admin`. On first run, you'll be prompted to create an admin account.

## Project Structure

```
src/
  api/
    article/
      content-types/
        article/
          schema.json        # Article field definitions
          lifecycles.ts      # Auto-calculate readingTime hook
      controllers/
        article.ts           # Request handlers (default)
      services/
        article.ts           # Business logic (default)
      routes/
        article.ts           # URL routing (default)
config/
  database.ts                # SQLite configuration
  middlewares.ts              # Security, CORS, session, logger
  server.ts                  # Host and port settings
```

## Content Model: Article

The Article collection type has the following fields:

| Field | Type | Description |
|-------|------|-------------|
| `title` | String | Article title |
| `body` | Rich Text | Article content |
| `UID` | UID (from title) | URL-friendly slug |
| `publishedDate` | Date | Publication date |
| `author` | String | Author name |
| `readingTime` | String | Auto-calculated by lifecycle hook |

## API Endpoints

After enabling public access for `find` and `findOne`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/articles` | List all articles (paginated) |
| `GET` | `/api/articles/:documentId` | Get a single article |

Filtering example:
```
GET /api/articles?filters[author][$eq]=Abdul Hai&sort=publishedDate:desc
```

## Lifecycle Hook

The `readingTime` field is auto-calculated before every create and update:

```ts
// src/api/article/content-types/article/lifecycles.ts
beforeCreate(event) {
  const { data } = event.params;
  if (data.body) {
    const wordCount = data.body.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    data.readingTime = `${minutes} min read`;
  }
}
```

## Permissions

Configured via Settings > Users & Permissions > Roles:

- **Public**: `find` and `findOne` enabled (read-only access)
- **Authenticated**: Full CRUD (requires JWT or API token)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run develop` | Start with auto-reload (development) |
| `npm run start` | Start without auto-reload (production) |
| `npm run build` | Build the admin panel |
