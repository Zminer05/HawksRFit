# Prisma Documentation Guide

## What is Prisma?

Prisma is an ORM (Object-Relational Mapper) that allows you to interact with your database using JavaScript/TypeScript instead of raw SQL. It simplifies database access, migrations, and schema management.

---

## Core Concepts

### 1. Prisma Schema

The `schema.prisma` file defines:

- Database connection
- Data models (tables)
- Prisma configuration

Example:

```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
}
```

---

### 2. Prisma Client

Prisma Client is an auto-generated query builder used to interact with your database.

Generate it with:

```bash
npx prisma generate
```

Use it in your code:

```js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
```

---

### 3. Database Migrations

Migrations keep your database schema in sync with your Prisma schema.

Run migrations:

```bash
npx prisma migrate dev --name init
```

This will:

- Create/update database tables
- Track schema changes

---

### 4. Querying the Database

#### Create

```js
await prisma.user.create({
  data: {
    name: "John",
    email: "john@example.com",
  },
});
```

#### Read

```js
await prisma.user.findMany();
```

#### Update

```js
await prisma.user.update({
  where: { id: 1 },
  data: { name: "Updated Name" },
});
```

#### Delete

```js
await prisma.user.delete({
  where: { id: 1 },
});
```

---

### 5. Environment Variables

Prisma uses a `.env` file for database connection:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/DATABASE_NAME"
```

---

## Project Workflow

1. Define models in `schema.prisma`
2. Run migration:

   ```bash
   npx prisma migrate dev
   ```

3. Generate client:

   ```bash
   npx prisma generate
   ```

4. Use Prisma Client in your app

---

## Useful Commands

```bash
npx prisma studio       # GUI to view/edit data
npx prisma generate     # Generate client
npx prisma migrate dev  # Run migrations
npx prisma db pull      # Sync schema from existing DB
npx prisma db push      # Push schema without migrations
```

---

## Best Practices

- Keep `schema.prisma` clean and organized
- Use migrations instead of manually editing the database
- Do not commit `.env` files
- Re-run `prisma generate` after schema changes
- Use meaningful model and field names

---

## Common Issues

### Prisma Client not working

Run:

```bash
npx prisma generate
```

### Database connection errors

- Check `DATABASE_URL`
- Ensure database server is running

### Schema not updating

Run:

```bash
npx prisma migrate dev
```

---

## Summary

Prisma simplifies database development by:

- Managing schema with a single file
- Generating a type-safe client
- Handling migrations automatically

It replaces raw SQL with clean, readable code and improves development speed and reliability.
