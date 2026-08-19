# TaskFlow API

A RESTful task-management API built with Node.js, Express, TypeScript, MongoDB, Mongoose, and Zod.

TaskFlow demonstrates a typed backend architecture with runtime request validation, persistent MongoDB storage, centralized error handling, controlled JSON serialization, and full CRUD functionality.

## Features

* Create, retrieve, update, and delete tasks
* Persistent MongoDB storage
* TypeScript request and route typing
* Runtime request validation with Zod
* Mongoose schema validation
* UUID-based public task IDs
* Automatic `createdAt` and `updatedAt` timestamps
* Clean public JSON responses
* Centralized error handling
* JSON 404 responses for unknown routes
* Environment-based configuration

## Tech Stack

* Node.js
* Express
* TypeScript
* MongoDB
* Mongoose
* Zod

## Task Model

A task contains:

```json
{
  "id": "uuid",
  "title": "Learn TypeScript",
  "description": "Optional task description",
  "status": "todo",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

Valid task statuses are:

* `todo`
* `in_progress`
* `done`

MongoDB's internal `_id` and Mongoose's `__v` fields are intentionally excluded from public API responses.

## API Endpoints

### Health Check

```http
GET /health
```

### Get All Tasks

```http
GET /tasks
```

### Get One Task

```http
GET /tasks/:id
```

### Create Task

```http
POST /tasks
```

Example request body:

```json
{
  "title": "Build TaskFlow",
  "description": "Finish the REST API",
  "status": "in_progress"
}
```

`status` is optional and defaults to `todo`.

### Update Task

```http
PATCH /tasks/:id
```

Example:

```json
{
  "status": "done"
}
```

Updates are partial, so only the fields being changed need to be provided.

### Delete Task

```http
DELETE /tasks/:id
```

## Validation

TaskFlow uses multiple layers of protection.

### TypeScript

Provides static type checking during development.

### Zod

Validates incoming HTTP request data at runtime before it reaches task controllers.

Zod also normalizes supported input, including trimming task titles and applying default values.

### Mongoose

Provides schema-level validation before documents are persisted to MongoDB.

## Request Flow

```text
HTTP Request
     |
     v
Express Router
     |
     v
Zod Validation Middleware
     |
     v
Controller
     |
     v
Mongoose Model
     |
     v
MongoDB
     |
     v
toJSON Transform
     |
     v
Public API Response
```

Unexpected application errors are forwarded to centralized error-handling middleware.

Requests that do not match an application route receive a structured JSON `404` response.

## Project Structure

```text
src/
├── config/
│   └── database.ts
├── controllers/
│   └── task.controller.ts
├── middleware/
│   ├── error.middleware.ts
│   ├── not-found.middleware.ts
│   └── validate.middleware.ts
├── models/
│   └── task.model.ts
├── routes/
│   └── task.routes.ts
├── schemas/
│   └── task.schema.ts
├── types/
│   └── task.types.ts
└── server.ts
```

## Getting Started

### Prerequisites

* Node.js
* npm
* MongoDB

This project currently runs directly from TypeScript source using Node's native TypeScript support.

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow_api
```

An `.env.example` file is included as a configuration reference.

### Start Development Server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

### Type Check

```bash
npm run typecheck
```

## Example Request

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Learn Zod",
    "status": "in_progress"
  }'
```

Example response:

```json
{
  "title": "Learn Zod",
  "status": "in_progress",
  "id": "generated-uuid",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## Error Responses

Invalid request bodies return structured validation information:

```json
{
  "message": "Invalid request body",
  "errors": []
}
```

Unknown resources return `404` responses:

```json
{
  "message": "task not found"
}
```

Unknown routes also return JSON:

```json
{
  "message": "Route not found",
  "method": "GET",
  "path": "/unknown"
}
```

Unexpected application failures are handled by centralized error middleware and return an internal server error response.

## Purpose

TaskFlow was built as a focused backend project for strengthening practical TypeScript development with Node.js and Express.

The project emphasizes separation of concerns, typed request handling, runtime validation, API design, database persistence, and maintainable middleware architecture.
