# EventHive API

An event management backend API built with Express.js, TypeScript, and PostgreSQL.

## Technologies

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- bcrypt

## Features

- User registration and login
- JWT-based authentication
- Role-based authorization
- Event creation, updating, and deletion
- Event listing and searching
- Event booking and cancellation

## Installation

1. Clone the repository:

   git clone: https://github.com/NazmulhaqueD/event-hive

2. Install dependencies:

   npm install

3. Create a `.env` file and configure:

   PORT=5000
   DATABASE_URL=your_database_url
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=7d

4. Run the project:

   npm run dev

## API Endpoints

### Authentication

- POST /api/v1/auth/signup
- POST /api/v1/auth/login

### Events

- POST /api/v1/events
- GET /api/v1/events
- GET /api/v1/events/:id
- PATCH /api/v1/events/:id
- DELETE /api/v1/events/:id

### Bookings

- POST /api/v1/bookings
- GET /api/v1/bookings
- PATCH /api/v1/bookings/:id/cancel

## Deployment

Live URL:

## Interview Video

Video Link:

## GitHub Repository

Repository: https://github.com/NazmulhaqueD/event-hive
