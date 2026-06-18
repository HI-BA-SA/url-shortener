# url-shortener

A URL shortener built with Node.js, Express, and SQLite.

## Features

- **Shorten URLs** — POST a URL, get back a short slug
- **Redirect** — Visit the short URL, get redirected
- **Click tracking** — Each redirect increments a counter
- **List and delete** — Admin endpoints for management
- **Persistent** — SQLite database, survives restarts

## Quick start

```bash
npm install
npm start
```

```bash
# Shorten
curl -X POST http://localhost:3000/shorten \
  -H 'Content-Type: application/json' \
  -d '{"url": "https://example.com/very/long/path"}'

# Visit
curl -L http://localhost:3000/abc12345

# Stats
curl http://localhost:3000/abc12345/stats
```

## Architecture

```
server.js  — Express routes
db.js      — SQLite operations
urls.db    — Persistent database (auto-created)
```

## Why this exists

The intermediate step: building a real web service with persistent storage, REST API design, and production considerations (error handling, redirects, analytics).
