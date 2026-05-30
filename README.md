# Job Board Web Application

A full-stack Job Board application built with React (Vite), Node.js, Express, and PostgreSQL (Prisma ORM).

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (or Docker for DB)
- Docker & Docker Compose (optional, for full containerized setup)

### 2. Environment Variables
1. Copy `.env.example` to `server/.env` and fill in the values:
   - Provide your Cloudinary credentials.
   - Provide your Gmail SMTP credentials (use an App Password if 2FA is enabled).
2. Create `client/.env` and set:
   `VITE_API_URL=http://localhost:5000/api`

### 3. Installation
Run the following from the root directory to install all dependencies:
```bash
npm run install:all
```

### 4. Database Setup (Prisma)
Navigate to the server directory and run migrations and seed:
```bash
cd server
npx prisma migrate dev --name init
npx prisma db seed
```

### 5. Running the Application
**Option A: Local Development**
Run the backend:
```bash
cd server
npm run dev
```
Run the frontend:
```bash
cd client
npm run dev
```

**Option B: Docker Compose**
Run the entire stack via Docker:
```bash
docker-compose up --build
```

## API Reference
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/jobs` - List jobs
- `GET /api/jobs/:id` - Job details
- `POST /api/jobs` - Post a job (Employer)
- `POST /api/applications/:jobId` - Apply for a job (Candidate)
- ... see `server/routes` for full list.
