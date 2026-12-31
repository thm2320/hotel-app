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

The web app runs on [http://localhost:5173](http://localhost:5173) and the API on [http://localhost:3000/api](http://localhost:3000/api).

`db:setup` applies migrations;  
`db:seed` adds 3 rooms, a few sample bookings and 2 demo admins (re-runnable)

Demo admin logins: `admin1` / `admin1` and `admin2` / `admin2`.

## Configuration

### API (`apps/api/.env`)


| Variable         | Default         | Meaning                                                                                                                                                      |
| ---------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DATABASE_URL`   | (required)      | Postgres connection string                                                                                                                                   |
| `SESSION_SECRET` | (required)      | Secret that signs the admin session cookie; the API does not start without it. The example value is fine for local use                                       |
| `API_PORT`       | `3000`          | Port the API listens on                                                                                                                                      |
| `HOTEL_TIMEZONE` | `Europe/London` | Time zone that decides "today"; an invalid zone stops the API at start-up. API only: the web app has `Europe/London` fixed in its code for the dinner cutoff |


### Web (`apps/web/.env`, optional)


| Variable   | Default                 | Meaning                                         |
| ---------- | ----------------------- | ----------------------------------------------- |
| `API_HOST` | `http://localhost:3000` | API address that `/api` requests are proxied to |
| `WEB_PORT` | `5173`                  | Port the web app runs on                        |


## API

All routes are under `/api`.

## Assumptions

### Guest

- Only 1 Hotel in London
- System in London, timezone is using London timezone by default
- A booking can start today. There is no limit on how far ahead a stay can start, and no maximum stay length.
- Booking cannot overlap. But checkout date can be checkin date of another booking.
- User can only cancel the booking before the check-in date
- Cancelling is final. It frees the room and deletes the dinners of the booking.
- Dinners are booked per night for all guests of the booking, with no dinner on the check-out day. A dinner can be changed until 14:00 hotel time on that day.
- A booking can be reviewed from its check-out date, once only, and the review cannot be edited. Cancelled bookings cannot be reviewed.
- A review has a rating from 1 to 5 and an optional comment.

### Admin

- There is one admin role, and all admins have the same rights.
- There is no public sign-up. 2 demo admins are seeded.
- The username can be an email and is not case-sensitive.
- A session lasts 8 hours and is extended by activity.
- The bookings list shows today by default, including bookings that check out today. Cancelled bookings are included unless filtered out.
- Admin can cancel any active booking, even during or after the stay. An existing review is kept.
- Admin cannot edit a booking or undo a cancellation.

## Unfinished / next steps

- Rate limit on admin login
- Password reset for admins
- CSRF token for admin requests

More to be completed.