# Task Management REST API

A backend-only Node.js and Express REST API for managing tasks and to-do items. This project is structured assignment with clear routing, controller, service, model, and middleware layers.

## Features

- Create a task with title, description, optional due date, and optional category
- List all tasks
- Get one task by id
- Update task details
- Mark a task as completed
- Prevent completing the same task twice
- Delete a task
- Centralized JSON error handling
- Request validation for task ids and request bodies
- MongoDB persistence with Mongoose
- Optional Jest and Supertest integration tests

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- cors
- nodemon
- Jest, Supertest, and mongodb-memory-server for tests

## Folder Structure

```text
task-management-api/
  src/
    config/
      db.js
    controllers/
      task.controller.js
    middlewares/
      errorHandler.js
      notFound.js
    models/
      task.model.js
    routes/
      index.js
      task.routes.js
    services/
      task.service.js
    utils/
      ApiError.js
    app.js
    server.js
  tests/
    task.routes.test.js
  .env.example
  .gitignore
  package.json
  README.md
```

### Layer Responsibilities

- `routes`: Defines API paths and maps them to controller functions.
- `controllers`: Handles HTTP request and response logic.
- `services`: Contains business logic and communicates with Mongoose models.
- `models`: Defines MongoDB schemas.
- `middlewares`: Handles shared Express middleware such as 404 and error responses.
- `config`: Contains infrastructure setup such as MongoDB connection logic.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Example `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management_api
NODE_ENV=development
```

Use a local MongoDB URI or a MongoDB Atlas connection string.

### 3. Run the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API will run at:

```text
http://localhost:5000
```

## API Documentation

Base URL:

```text
/api/tasks
```

### Health Check

```http
GET /
```

Response:

```json
{
  "message": "Task Management API is running"
}
```

### Create Task

```http
POST /api/tasks
```

Request body:

```json
{
  "title": "Finish internship assignment",
  "description": "Build a clean Express and MongoDB REST API",
  "dueDate": "2026-05-10",
  "category": "Interview"
}
```

Success response: `201 Created`

```json
{
  "message": "Task created successfully",
  "data": {
    "_id": "6635d9d9f24adf2f3d771234",
    "title": "Finish internship assignment",
    "description": "Build a clean Express and MongoDB REST API",
    "completed": false,
    "dueDate": "2026-05-10T00:00:00.000Z",
    "category": "Interview",
    "createdAt": "2026-05-02T12:00:00.000Z",
    "updatedAt": "2026-05-02T12:00:00.000Z"
  }
}
```

Validation error response: `400 Bad Request`

```json
{
  "success": false,
  "message": "Title is required and cannot be empty"
}
```

### List All Tasks

```http
GET /api/tasks
```

Success response: `200 OK`

```json
{
  "message": "Tasks fetched successfully",
  "count": 1,
  "data": [
    {
      "_id": "6635d9d9f24adf2f3d771234",
      "title": "Finish internship assignment",
      "description": "Build a clean Express and MongoDB REST API",
      "completed": false,
      "createdAt": "2026-05-02T12:00:00.000Z",
      "updatedAt": "2026-05-02T12:00:00.000Z"
    }
  ]
}
```

### Get Single Task

```http
GET /api/tasks/:id
```

Success response: `200 OK`

```json
{
  "message": "Task fetched successfully",
  "data": {
    "_id": "6635d9d9f24adf2f3d771234",
    "title": "Finish internship assignment",
    "description": "Build a clean Express and MongoDB REST API",
    "completed": false
  }
}
```

Not found response: `404 Not Found`

```json
{
  "success": false,
  "message": "Task not found"
}
```

Invalid id response: `400 Bad Request`

```json
{
  "success": false,
  "message": "Invalid task id"
}
```

### Update Task

```http
PATCH /api/tasks/:id
```

Request body:

```json
{
  "title": "Finish and submit assignment",
  "description": "Add README and tests before submitting",
  "dueDate": "2026-05-12",
  "category": "Career"
}
```

Success response: `200 OK`

```json
{
  "message": "Task updated successfully",
  "data": {
    "_id": "6635d9d9f24adf2f3d771234",
    "title": "Finish and submit assignment",
    "description": "Add README and tests before submitting",
    "completed": false,
    "dueDate": "2026-05-12T00:00:00.000Z",
    "category": "Career"
  }
}
```

### Mark Task As Completed

```http
PATCH /api/tasks/:id/complete
```

Success response: `200 OK`

```json
{
  "message": "Task marked as completed",
  "data": {
    "_id": "6635d9d9f24adf2f3d771234",
    "title": "Finish and submit assignment",
    "completed": true
  }
}
```

Already completed response: `400 Bad Request`

```json
{
  "success": false,
  "message": "Task is already completed"
}
```

### Delete Task

```http
DELETE /api/tasks/:id
```

Success response: `200 OK`

```json
{
  "message": "Task deleted successfully",
  "data": {
    "_id": "6635d9d9f24adf2f3d771234",
    "title": "Finish and submit assignment",
    "completed": true
  }
}
```

## Status Codes

- `201`: Task created successfully
- `200`: Request completed successfully
- `400`: Validation error, invalid id, invalid body, or already completed task
- `404`: Task or route not found
- `500`: Unexpected server or database error

## Validation and Error Handling

The API validates:

- `title` is required, trimmed, and cannot be empty
- `description` is optional and trimmed
- `dueDate` must be a valid date if provided
- `category` is optional and trimmed
- MongoDB object ids must be valid before querying
- Completed tasks cannot be completed again

All errors are returned as JSON:

```json
{
  "success": false,
  "message": "Clear error message",
  "details": []
}
```

The `details` property is included only when extra validation information is available.

## Run Tests

```bash
npm test
```

The tests use `mongodb-memory-server`, so they do not require a local MongoDB instance.

"# Task_Management_Api" 
