# Deployment Guide

This document describes how to deploy the Library Management System using Vercel, Render, and Neon PostgreSQL.

## 1. Deployment Architecture

The application uses the following deployment architecture:

| Component | Platform | Responsibility |
|---|---|---|
| Frontend | Vercel | Hosts the React application |
| Backend | Render | Hosts the NestJS REST API |
| Database | Neon | Provides PostgreSQL database hosting |

The frontend communicates with the backend through HTTP requests. The backend connects to the Neon PostgreSQL database using Prisma ORM.

## 2. Database Deployment — Neon

The application uses PostgreSQL hosted on Neon.

### Database Configuration

1. Create a PostgreSQL project on Neon.
2. Obtain the pooled connection string for application runtime connections.
3. Obtain the direct connection string for database migrations.
4. Configure the connection strings as environment variables in the backend hosting platform.

The backend requires:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Pooled PostgreSQL connection for runtime operations |
| `DIRECT_URL` | Direct PostgreSQL connection for migrations |

Keep database credentials private. Never commit actual connection strings to GitHub.

## 3. Backend Deployment — Render

The NestJS backend is deployed as a Render Web Service.

### Configuration

Connect the GitHub repository to Render and configure the service as follows:

| Setting | Value |
|---|---|
| Service Type | Web Service |
| Repository | `library-management-system` |
| Branch | `main` |
| Root Directory | `api` |
| Build Command | `npm install && npx prisma generate && npx prisma migrate deploy && npm run build` |
| Start Command | `npm run start:prod` |

### Environment Variables

Add the following environment variables in the Render service settings:

| Variable | Value |
|---|---|
| `DATABASE_URL` | Neon pooled connection string |
| `DIRECT_URL` | Neon direct connection string |
| `JWT_SECRET` | A strong, randomly generated secret |

Do not use placeholder values in production.

### Deployment Process

1. Push the backend source code to GitHub.
2. Connect the repository to Render.
3. Configure the root directory, build command, and start command.
4. Add the required environment variables.
5. Deploy the service.
6. Check the deployment logs to confirm that the build and startup complete successfully.

Render uses `npx prisma migrate deploy` to apply committed database migrations during deployment.

The deployed API is accessible through the Render service URL.

## 4. Frontend Deployment — Vercel

The React frontend is deployed on Vercel.

### Configuration

Connect the GitHub repository to Vercel and configure the project:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `client` |
| Production Branch | `main` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### Environment Variable

Configure the following environment variable in Vercel:

| Variable | Value |
|---|---|
| `VITE_API_URL` | The deployed Render backend URL |

The frontend uses this variable to determine where API requests should be sent.

### Deployment Process

1. Import the GitHub repository into Vercel.
2. Set the project root directory to `client`.
3. Configure the build command and output directory.
4. Add the `VITE_API_URL` environment variable.
5. Deploy the application.
6. Open the deployed frontend and verify that it can communicate with the backend.

If the backend URL changes, update `VITE_API_URL` and redeploy the frontend.

## 5. Production Environment Configuration

The application requires the following environment variables:

### Backend

```env
DATABASE_URL="your-neon-pooled-connection-string"
DIRECT_URL="your-neon-direct-connection-string"
JWT_SECRET="your-secure-random-secret"
```

### Frontend

```env
VITE_API_URL="your-render-backend-url"
```

The backend environment variables must be configured in Render, while the frontend variable must be configured in Vercel.

Actual secrets and database credentials must never be included in source control.

## 6. Deployment Verification

After deployment, perform the following checks:

- Confirm that the Render backend service starts successfully.
- Confirm that the Vercel frontend loads successfully.
- Confirm that the frontend can retrieve books and genres from the backend.
- Test user registration and login.
- Verify that protected routes require authentication.
- Test book discovery and reading-list functionality.
- Test borrowing requests and librarian operations.
- Test study-space booking and booking conflict validation.

Review the hosting platform logs if any deployment or API errors occur.

## 7. Continuous Deployment

Both Vercel and Render are connected to the GitHub repository.

When changes are pushed to the configured production branch, the platforms can automatically initiate new deployments.

Before pushing changes to production:

1. Build the backend successfully.
2. Run the relevant backend tests.
3. Build the frontend successfully.
4. Confirm that environment variables are correctly configured.

## 8. Security Considerations

- Use strong secrets for JWT authentication.
- Keep database credentials in environment variables.
- Never commit `.env` files.
- Use HTTPS for production communication.
- Restrict access to hosting platform credentials.
- Review deployment logs for errors without exposing sensitive credentials.
