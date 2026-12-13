# Gather — Event Ticket Booking

A full-stack event discovery and ticket booking application built for the Incubyte TDD Kata. The interface uses a warm, light visual system and supports customer and administrator workflows.

## Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Authentication:** JWT and bcrypt password hashing
- **Testing:** Jest and Supertest (backend)

## Data model
MongoDB collections are separated by responsibility: `users`, `roles`, `venues`, `categories`, `events`, `eventinventories`, `bookings`, and `bookingitems`. References keep entities reusable. Booking items deliberately store `unitPrice` and `totalPrice` as a historical price snapshot so later event price changes do not rewrite past purchases.

## Requirements
Node.js 18+, npm, and MongoDB Atlas (recommended) or a MongoDB replica set. Booking and cancellation use MongoDB transactions, so a standalone MongoDB server is not sufficient.

## Run locally
1. Clone this repository and open its root folder.
2. In `backend`, run `npm install`.
3. Copy `backend/.env.example` to `backend/.env` and configure `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
4. Run `npm run dev` in `backend`. This connects to MongoDB and seeds the customer/admin roles.
5. In a second terminal, run `npm install` and `npm run dev` in `frontend`.
6. Open the Vite URL (normally http://localhost:5173).
7. To create the administrator account, run `node scripts/create-admin.js` from `backend` after setting the admin credentials in `.env`. Then log in with those credentials.
8. Optional: run `node scripts/seed-demo.js` from `backend` to add three sample events for the UI.

## API
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register customer |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Authenticated | Current user |
| GET | `/api/events` | Public | Upcoming events |
| GET | `/api/events/search` | Public | Search/filter upcoming events with `q`, `category`, `from`, `to` |
| POST | `/api/events` | Admin | Create event |
| PUT | `/api/events/:id` | Admin | Update event fields |
| DELETE | `/api/events/:id` | Admin | Delete event |
| POST | `/api/events/:id/add-seats` | Admin | Increase inventory |
| POST | `/api/events/:id/book` | Authenticated | Book tickets (`{ "tickets": 2 }`) |
| GET | `/api/bookings/me` | Authenticated | Current user's bookings |
| POST | `/api/bookings/:id/cancel` | Owner | Cancel before event starts |

## Tests
From `backend`, run `npm test`. The suite includes focused unit tests for ticket count validation, past-event restrictions, booking total calculation, plus the API health check. Run tests before pushing changes and add integration tests as the API evolves. A GitHub Actions workflow is included for backend tests and frontend builds.

## Business rules implemented
- Event codes are unique (MongoDB unique index and conflict response).
- Ticket count must be a positive integer and cannot exceed available inventory.
- Past events cannot be booked.
- Booking records retain the booking-time price.
- Cancellation is restricted to the booking owner, before event start, and only once; seats are restored in the same transaction.
- Admin-only event and inventory operations are protected by role middleware.

## Git workflow
Use small, truthful commits that describe the work actually performed. For example:
- `test: add booking rule unit tests`
- `feat: implement JWT authentication and roles`
- `feat: implement event discovery and admin management`
- `feat: implement transactional ticket booking and cancellation`
- `docs: add setup and assessment documentation`

## My AI Usage
I used ChatGPT as an AI pair-programming assistant during this assessment. I used it to discuss the domain model and collection boundaries, plan API routes and validation rules, scaffold parts of the application, review implementation choices, and help identify edge cases. I reviewed and adapted the generated code, ran the application and tests, and remain responsible for understanding and verifying the submitted work. AI assistance accelerated repetitive setup and helped me consider edge cases; it did not replace the need to inspect the code, test behavior, or make engineering decisions. The conversation history required by the assessment should be added unedited in `prompts/` before submission.

## Screenshots
Add genuine screenshots of your locally running application to `screenshots/` before submission. Do not use mock screenshots.

## Current limitations / next improvements
The current assessment implementation is an MVP. Add full API integration coverage, richer event editing (including venue/category changes), pagination, rate limiting, request validation schemas, CI workflow, deployment configuration, and accessibility review before production use.
