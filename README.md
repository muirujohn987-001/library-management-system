# Library Management System

A full-stack Library Management System built to simplify library operations, book discovery, user management, borrowing requests, and study-space booking.

## Live Application

**Frontend:** [Library Management System](https://library-management-system-puce-chi.vercel.app/)

**Backend:** Deployed on Render.

**Database:** PostgreSQL hosted on Neon.

## Project Overview

The Library Management System provides a platform where users can explore books, manage their reading lists, authenticate securely, and interact with library services.

The system uses a React frontend connected to a NestJS REST API, with PostgreSQL providing persistent data storage through Prisma ORM.

## Technologies Used

### Frontend
- React 19
- JavaScript
- Vite
- React Router
- Axios
- Tailwind CSS

### Backend
- NestJS
- TypeScript
- Node.js
- Prisma ORM 7
- JWT Authentication
- Passport
- bcryptjs

### Database and Deployment
- PostgreSQL
- Neon
- Render
- Vercel
- Git and GitHub

## System Architecture

The application follows a client-server architecture.

```text
              USER
                |
                v
         React Frontend
            (Vercel)
                |
                | HTTP Requests
                v
          NestJS REST API
             (Render)
                |
                | Prisma ORM
                v
           PostgreSQL
              (Neon)
```

The frontend communicates with the backend through HTTP requests using Axios. The backend handles application logic, authentication, validation, and database operations.

Prisma ORM provides the interface between the NestJS application and PostgreSQL.

## Key Features

- User registration and authentication.
- Role-based access for Patrons and Librarians.
- Book and genre management.
- Book discovery through searching and genre filtering.
- Pagination for book listings.
- Reading-list management with browser local storage persistence.
- Borrowing requests and librarian approval workflows.
- Borrowing status management and fine calculation.
- Study-space booking with availability and time-conflict checks.

## Database Schema

The database contains the following main models:

- **User:** Stores user information, including name, email, password hash, and role.
- **Genre:** Stores book categories and their descriptions.
- **Book:** Stores book information and references its genre through a foreign key.
- **BorrowRequest:** Stores borrowing requests and their associated statuses.
- **Space:** Stores information about bookable study spaces.
- **Booking:** Stores study-space booking information.

The `Role` enum defines two user roles: `PATRON` and `LIBRARIAN`.

Other enums define borrowing and booking statuses.

### Schema Decisions

The `Genre` model is maintained separately from the `Book` model rather than embedding genre information directly into each book.

This design establishes a one-to-many relationship between genres and books. One genre can contain multiple books, while each book belongs to one genre.

Using a separate `Genre` model avoids repeating genre names and descriptions across multiple book records. It also makes it easier to update genre information consistently and maintain referential integrity through the `genreId` foreign key.

This relational approach improves data organisation, consistency, and maintainability.

## Project Structure

```text
library-management-system/
│
├── api/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── src/
│   │   ├── auth/
│   │   ├── books/
│   │   ├── genres/
│   │   ├── users/
│   │   ├── borrow-requests/
│   │   ├── bookings/
│   │   ├── spaces/
│   │   └── prisma/
│   │
│   ├── .env.example
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── docs/
│   └── postman_collection.json
│
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- PostgreSQL database or a Neon PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/muirujohn987-001/library-management-system.git

cd library-management-system
```

### 2. Set Up the Backend

Navigate into the API directory:

```bash
cd api
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Configure the required environment variables in `api/.env`:

```env
DATABASE_URL="your-pooled-postgresql-connection-string"
DIRECT_URL="your-direct-postgresql-connection-string"
JWT_SECRET="your-secure-secret"
```

- `DATABASE_URL` is used for runtime database connections.
- `DIRECT_URL` is used for database migrations.
- `JWT_SECRET` is used for signing authentication tokens.

Do not commit your actual `.env` file.

### 3. Configure the Database

Apply database migrations:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

If the database seed script is configured and working, run:

```bash
npx prisma db seed
```

### 4. Start the Backend

```bash
npm run start:dev
```

The backend runs locally at:

```text
http://localhost:3000
```

### 5. Set Up the Frontend

Open another terminal and navigate to the client directory:

```bash
cd library-management-system/client
```

Install dependencies:

```bash
npm install
```

Create the frontend environment file:

```bash
echo "VITE_API_URL=http://localhost:3000" > .env
```

Start the frontend:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

## Testing and Building

### Backend

Build the backend:

```bash
cd api
npm run build
```

Run Jest tests:

```bash
npm test
```

Run Vitest tests:

```bash
npx vitest run
```

Run end-to-end tests:

```bash
npm run test:e2e
```

### Frontend

Build the frontend for production:

```bash
cd client
npm run build
```

Run the linter:

```bash
npm run lint
```

## Deployment

The application uses three services:

| Component | Platform | Purpose |
|---|---|---|
| Frontend | Vercel | React application hosting |
| Backend | Render | NestJS API hosting |
| Database | Neon | PostgreSQL database hosting |

The frontend uses the `VITE_API_URL` environment variable to communicate with the deployed backend.

The backend uses `DATABASE_URL` for runtime database connections and `DIRECT_URL` for database migrations.

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment configuration and instructions.

## Security Considerations

- Passwords are hashed using bcryptjs.
- Authentication uses JSON Web Tokens.
- Role-based authorization protects restricted operations.
- Environment variables are used for sensitive configuration.
- Actual database credentials and secrets must never be committed to version control.

## API Documentation

The Postman collection is available in:

```text
docs/postman_collection.json
```

It can be imported into Postman for API testing.

## Future Improvements

Potential improvements include:

- Automated overdue borrowing status updates.
- More comprehensive automated integration tests.
- Enhanced monitoring and logging.
- Improved concurrency handling for simultaneous study-space bookings.
- Additional reporting and analytics for librarians.

## Author

Developed as an individual academic project.

**Library Management System**
Full-stack application using React, NestJS, Prisma, and PostgreSQL.
