# Hotel booking app

A hotel booking web app in a Turborepo monorepo: a NestJS API (`apps/api`) backed by Postgres. The web front end is added in a later step.

## Prerequisites

- Node 22 (`nvm install` reads `.nvmrc`)
- Docker (for Postgres)

## Quick start

```sh
nvm use
cp .env.example .env
npm install
npm run db:up
npm run db:setup
npm run dev
```

The API runs on http://localhost:3000.

`npm run db:setup` is added in a later step and does not work yet.

## Resetting the data

`docker compose down -v` wipes the database volume. Afterwards run `npm run db:up` and `npm run db:setup` again.

## Design decisions

To be completed.

## Assumptions

To be completed.

## Unfinished / next steps

To be completed.

## AI use

To be completed.
