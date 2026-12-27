# Hotel booking app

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
npm run db:seed
npm run dev
```

The API runs on http://localhost:3000.

`db:setup` applies migrations;  
`db:seed` adds 3 rooms (re-runable)

## Resetting the data

`docker compose down -v` wipes the database volume. Afterwards run `npm run db:up`, `npm run db:setup` and `npm run db:seed` again.

## Design decisions

To be completed.

## Assumptions

To be completed.

## Unfinished / next steps

To be completed.

## AI use

To be completed.
