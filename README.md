# Vodafone Albania — Tourist Packages Platform

A full-stack web application that allows tourists visiting Albania to browse, activate, and manage Vodafone telecom packages (mobile, internet, TV bundles, and more).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (React 19), TypeScript, Tailwind CSS 4 |
| Backend | Spring Boot 3.5, Java 17, Maven |
| Database | PostgreSQL |
| ORM | Spring Data JPA / Hibernate |
| UI | shadcn/ui, Lucide React |

---

## Features

- **Package Browsing** — View telecom packages by category: Mobile, Internet, TV, Tourist bundles
- **Package Activation** — Activate a package by entering name, email, and phone number via a guided 4-step flow
- **User Dashboard** — View active subscriptions and activation history per user
- **Auto User Creation** — New users are created automatically on first activation
- **Duplicate Prevention** — Blocks activating the same package twice for the same user
- **Phone Normalization** — Supports Albanian phone formats (`+355`, `0355`, `355`)
- **Deactivation** — Users can deactivate packages from their dashboard

---

## Project Structure

```
Vodafone Intership/
├── frontend/                  # Next.js application
│   ├── app/                   # Pages (packages, user, mobile, internet, …)
│   ├── components/            # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── PackCard.tsx
│   │   └── ActivationModal.tsx
│   ├── lib/utils.ts           # Tailwind utility helpers
│   └── public/assets/         # Static assets (logo, images)
│
└── backend/project/           # Spring Boot application
    └── src/main/java/al/tourist/project/
        ├── controller/        # REST API controllers
        ├── service/           # Business logic
        ├── model/             # JPA entities (User, TelecomPackage, Activation)
        ├── repository/        # Spring Data repositories
        ├── dto/               # Request/response DTOs
        ├── config/            # CORS & ModelMapper config
        └── exception/         # Global exception handling
```

---

## Prerequisites

- **Node.js** 20+
- **Java** 17
- **Maven** 3.8+
- **PostgreSQL** running locally

---

## Getting Started

### 1. Database Setup

Create the database in PostgreSQL:

```sql
CREATE DATABASE vdf_tourist_db;
```

### 2. Backend

```bash
cd backend/project
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`.

> **Configuration** — edit `src/main/resources/application.properties` to match your PostgreSQL credentials:
> ```properties
> spring.datasource.url=jdbc:postgresql://localhost:5432/vdf_tourist_db
> spring.datasource.username=postgres
> spring.datasource.password=your_password
> ```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

> **Optional** — create a `.env.local` file to override the API base URL:
> ```env
> NEXT_PUBLIC_API_BASE=http://localhost:8080
> ```

---

## API Reference

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/{id}` | Get user by ID |
| `GET` | `/api/users/by-phone/{phone}` | Get user by phone number |
| `PUT` | `/api/users/{id}` | Update user details |

### Packages

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/packages` | List all packages |
| `GET` | `/api/packages/{id}` | Get package by ID |
| `GET` | `/api/packages/type/{type}` | Filter by type (`MOBILE`, `INTERNET`, `TV`, `BUNDLE`, `TOURIST`) |
| `POST` | `/api/packages` | Create a package |
| `PUT` | `/api/packages/{id}` | Update a package |
| `DELETE` | `/api/packages/{id}` | Delete a package |

### Activations

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/activations` | Activate a package for a user |
| `GET` | `/api/activations` | List all activations |
| `GET` | `/api/activations/user/{id}` | Get active packages for a user |
| `PATCH` | `/api/activations/{id}/deactivate` | Deactivate a package |

---

## Database Schema

**users** — `id`, `name`, `surname`, `email` (unique), `phone` (unique)

**telecom_packages** — `id`, `name`, `type`, `description`, `price`, `validity_days`, `data_allowance`, `voice_allowance`, `sms_allowance`, `active`

**activations** — `id`, `user_id` (FK), `telecom_package_id` (FK), `activation_date`, `activation_method`, `status` (`ACTIVATED` | `INACTIVE`)

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend dev server (Turbopack) |
| `npm run build` | Build frontend for production |
| `npm run lint` | Run ESLint |
| `./mvnw spring-boot:run` | Start backend dev server |
| `./mvnw clean install` | Build backend JAR |

---
