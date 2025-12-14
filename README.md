# Node.js GraphQL Server (Prisma Edition)

![Node.js](https://img.shields.io/badge/node-%3E%3D22-green)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue)
![GraphQL](https://img.shields.io/badge/graphql-16.x-blueviolet)
![Prisma](https://img.shields.io/badge/prisma-7.x-2d3748)
![SQLite](https://img.shields.io/badge/sqlite-dev-lightgrey)
![GraphiQL](https://img.shields.io/badge/graphiql-embedded-yellow)
![Render](https://img.shields.io/badge/render-deployed-brightgreen)

A **minimal but production-ready GraphQL server** built with:

* Native **Node.js http** module
* Official **graphql** package (no Apollo, no Express)
* **Prisma ORM** with SQLite (easy to switch to PostgreSQL)
* Embedded **GraphiQL UI**
* **TypeScript** with strict, modern configuration
* Tested and deployed on **Render.com**

This project is intentionally framework-light to clearly demonstrate how GraphQL, Prisma, and Node.js work together under the hood.

---

## 🚀 Getting Started (Local)

### 1️⃣ Install dependencies

```bash
npm install
```

### 2️⃣ Setup database (generate client, migrate, seed)

```bash
npm run setup
```

This will:

* generate Prisma Client
* apply migrations
* seed initial users and messages

### 3️⃣ Run the server in development

```bash
npm run dev
```

### 4️⃣ Open GraphiQL

👉 [http://localhost:8080/](http://localhost:8080/)

---

## ⚙️ Environment Variables

All necessary environment variables are already defined in `example.env`.  
To use them locally, **simply rename `example.env` to `.env`** in the project root.  

> **Important:** The database connection string (`DATABASE_URL`) is defined in the environment.  
> * Locally → read from `.env` (originally `example.env`)  
> * On Render → read from `render.yaml` under `envVars`  

This means you can change the database path or switch to PostgreSQL by editing either `.env` (local) or `render.yaml` (deployment) without touching the code.

---

## 🔌 Endpoints

| Path       | Method | Description           |
| ---------- | ------ | --------------------- |
| `/`        | GET    | Embedded GraphiQL UI  |
| `/graphql` | POST   | Main GraphQL endpoint |

---

## 📚 GraphQL Schema Overview

### User

```graphql
type User {
  id: ID!
  name: String!
  email: String!
  messages: [Message!]!
}
```

### Message

```graphql
type Message {
  id: ID!
  message: String!
  timestamp: String!
  user: User!
}
```

---

## 🔍 Example Queries

### Hello

```graphql
{
  hello
}
```

### Get all users with messages

```graphql
{
  users {
    id
    name
    email
    messages {
      id
      message
      timestamp
    }
  }
}
```

### Get user by ID

```graphql
{
  user(id: "USER_ID_HERE") {
    id
    name
    email
  }
}
```

---

## ✍️ Mutations

### Send a message

```graphql
mutation {
  sendMessage(
    message: "Hello from GraphiQL!"
    userId: "USER_ID_HERE"
  ) {
    id
    message
    timestamp
    user {
      id
      name
    }
  }
}
```

---

## 🧪 Curl Examples

### Hello Query

```bash
curl -X POST http://localhost:8080/graphql   -H "Content-Type: application/json"   -d '{"query":"{ hello }"}'
```

### Get All Users

```bash
curl -X POST http://localhost:8080/graphql   -H "Content-Type: application/json"   -d '{"query":"{ users { id name email } }"}'
```

### Get Single User

```bash
curl -X POST http://localhost:8080/graphql   -H "Content-Type: application/json"   -d '{"query":"{ user(id: \"USER_ID_HERE\") { id name email } }"}'
```

### Send Message

```bash
curl -X POST http://localhost:8080/graphql   -H "Content-Type: application/json"   -d '{"query":"mutation { sendMessage(message: \"Hello from curl\", userId: \"USER_ID_HERE\") { message timestamp } }"}'
```

---

## 🧪 Seed Data

The seed script creates:

* Users: **Alice**, **Bob**, **Carol**
* Example messages linked via foreign keys

Re-run seeds safely using `upsert`:

```bash
npm run seed
```

---

## 🛠 Useful Scripts

| Script                 | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start dev server with ts-node    |
| `npm run build`        | Compile TypeScript to `dist/`    |
| `npm start`            | Run compiled server              |
| `npm run setup`        | Generate client + migrate + seed |
| `npm run prisma:reset` | Reset database (⚠ destructive)   |
| `npm run clean`        | Remove DB and migrations         |

---

## ✨ Features

* Pure GraphQL server (no Apollo / Express)
* Prisma Client with relational models
* One-to-many relation: **User → Messages**
* Database migrations and seed scripts
* Embedded GraphiQL IDE at `/`
* Ready for Render deployment
* Clean separation of dev / build / setup steps

---

## 📦 Tech Stack

* **Node.js** ≥ 22
* **TypeScript** 5.x
* **graphql** 16.x
* **Prisma** 7.x
* **SQLite** (dev)
* **GraphiQL** (CDN)
* **Render.com** (deployment)

---

## 🧭 TODO (Production-Ready Improvements)

- Add environment-based config (dev / prod)
- Add unit/integration tests
- Replace SQLite with PostgreSQL in production
- Add authentication & authorization
- Input validation & error handling
- Pagination and filtering
- Rate limiting
- Logging & monitoring
- Health check endpoint
- CI pipeline (lint, test, build)
- Docker support

---

## 📌 Notes

- User IDs are generated using `cuid()` (not numeric).
- Foreign key constraints are enforced by Prisma.
- This project intentionally avoids frameworks for clarity.

---

## Deploy in 10 seconds

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)
