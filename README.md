# Hotel booking app

## Prerequisites

- Node 22 (`nvm install` reads `.nvmrc`)
- Docker (for Postgres)

## Quick start

```sh
nvm use
cp apps/api/.env.example apps/api/.env
npm install
npm run db:up
npm run db:setup
npm run db:seed
npm run dev
```

The API runs on http://localhost:3000/api.

`db:setup` applies migrations;  
`db:seed` adds 3 rooms, a few sample bookings and 2 demo admins (re-runable)

Demo admin logins: `admin1` / `admin1` and `admin2` / `admin2`.

## Configuration (`apps/api/.env`)

| Variable | Default | Meaning |
|---|---|---|
| `DATABASE_URL` | (required) | Postgres connection string |
| `API_PORT` | `3000` | Port the API listens on |
| `HOTEL_TIMEZONE` | `Europe/London` | Time zone that decides "today"; an invalid zone stops the API at start-up |

## API

All routes are under `/api`.

## Assumptions

- Only 1 Hotel in London
- System in London, timezone is using London timezone by default
- A booking can start today. There is no limit on how far ahead a stay can start, and no maximum stay length.
- Booking cannot overlap. But checkout date can be checkin date of another booking.
- User can only cancel the booking before the check-in date

## Unfinished / next steps

To be completed.


