# Travel User Frontend

Public-facing React site that renders CMS-built pages dynamically.

## Prerequisites

- Node.js 20+
- Running backend API with published pages
- Sibling `travel-cms-admin` repo (for `@travel/page-components` local dependency)

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

User site: http://localhost:5174

## Docker

```bash
docker compose up --build
```

User site: http://localhost:3000

Note: Docker build requires `@travel/page-components`. For standalone Docker builds from this repo only, copy or npm-pack the components package first.

## Features

- Dynamic landing page from CMS root page
- Page rendering by slug (`/:slug`)
- Browse page with category/subcategory filters and search
- SEO meta tags from page fields

## Full stack

See `travel-cms-backend` README for running all services together:

```bash
cd ../travel-cms-backend
docker compose -f docker-compose.stack.yml up --build
```
