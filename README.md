# ContextOS

### Everything worth remembering, in one place.

ContextOS is a personal knowledge and memory management platform designed to help individuals capture, organise and revisit useful information from different aspects of their lives.

From personal ideas and travel experiences to articles, learning resources and everyday discoveries, ContextOS provides a centralised space to keep information organised and accessible.

---

## Overview

Information worth remembering often gets scattered across browser bookmarks, notes, messages and different applications.

ContextOS addresses this problem by providing a single platform where users can save information, organise it using categories and tags, and access it whenever needed.

The application focuses on making personal knowledge management simple, structured and accessible.

## Features

### Authentication and User Management
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected application routes.
- User-specific knowledge management.

### Knowledge Management
- Create, view, edit and delete knowledge entries.
- Organise entries using custom categories.
- Add tags to entries for better organisation.
- Select an entry type such as personal note, idea, article, video, website or book.
- Save an external reference URL.
- Pin important entries for quick identification.

### Search and Organisation
- Search saved entries.
- Filter entries by category and entry type.
- Browse entries through pagination.
- View individual entries with their complete details.

### Dashboard
- View total saved entries.
- Track pinned entries.
- View category statistics.
- Access recently saved entries.
- Get an overview of the personal collection.

### User Interface
- Responsive interface for desktop and smaller screens.
- Dark visual theme with gold accents.
- Dedicated dashboard and personal collection.
- Consistent navigation and entry management experience.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| Icons | Lucide React |
| HTTP Client | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Token |
| Password Security | bcryptjs |
| Validation | Zod |
| Security Middleware | Helmet, CORS |

---

## Application Architecture

ContextOS follows a client-server architecture.

1. The React frontend handles the user interface, navigation, forms and application state.
2. Axios communicates with the Express REST API.
3. Express routes receive requests and apply authentication and validation middleware.
4. Controllers coordinate request handling.
5. Service modules contain application-level operations.
6. Mongoose interacts with MongoDB to persist and retrieve user-specific data.

### Request Flow

```text
User
  |
  v
React Frontend
  |
  v
Axios API Client
  |
  v
Express REST API
  |
  +----------------------+
  |                      |
  v                      v
Authentication       Validation
Middleware           Middleware
  |                      |
  +----------+-----------+
             |
             v
         Controllers
             |
             v
          Services
             |
             v
          Mongoose
             |
             v
          MongoDB
```

### Authentication Flow

- Users register or log in through the frontend.
- The backend validates the submitted credentials.
- Passwords are securely hashed before storage.
- After successful authentication, the backend issues a JWT.
- The frontend stores the token in local storage.
- Axios attaches the token to subsequent API requests through the Authorization header.
- Protected backend routes verify the token before allowing access to user-specific resources.

---

## Project Structure

```text
ContextOS/
|
|-- client/
|   |-- public/
|   |-- src/
|       |-- assets/
|       |-- components/
|       |   |-- dashboard/
|       |   |-- knowledge/
|       |-- context/
|       |-- layouts/
|       |-- pages/
|       |-- routes/
|       |-- services/
|       |-- App.jsx
|       |-- main.jsx
|   |-- package.json
|   |-- vite.config.js
|
|-- server/
|   |-- src/
|       |-- config/
|       |-- controller/
|       |-- middleware/
|       |-- models/
|       |-- routes/
|       |-- services/
|       |-- validators/
|       |-- app.js
|       |-- index.js
|   |-- package.json
|
|-- .gitignore
|-- README.md
```

---

## Getting Started

Follow these instructions to run ContextOS locally.

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas account)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ShreeThalkari/ContextOS.git
cd ContextOS
```

### 2. Configure the backend

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secure_jwt_secret
```

Replace the MongoDB connection string and JWT secret with your own values.

### 3. Start the backend

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 4. Configure the frontend

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

The frontend uses the following default API URL:

```text
http://localhost:5000/api
```

If you need a different API address, create a `.env` file inside `client`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the frontend

```bash
npm run dev
```

Open the local Vite URL displayed in your terminal, normally:

```text
http://localhost:5173
```

Register an account to begin using ContextOS.

---

## API Endpoints

All API endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/me` | Retrieve the authenticated user |

### Knowledge Management

All knowledge endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/knowledge` | Create an entry |
| GET | `/knowledge` | Retrieve entries |
| GET | `/knowledge/:id` | Retrieve a specific entry |
| PATCH | `/knowledge/:id` | Update an entry |
| DELETE | `/knowledge/:id` | Delete an entry |

The collection endpoint supports validated query parameters for searching, filtering and pagination.

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard` | Retrieve dashboard statistics |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API availability |

---

## Data Model

Each knowledge entry contains the following information:

| Field | Description |
|---|---|
| `title` | Title of the entry |
| `content` | Main information or notes |
| `category` | Category used for organisation |
| `tags` | Array of associated tags |
| `sourceType` | Type of saved entry |
| `sourceUrl` | Optional external reference |
| `isPinned` | Indicates whether the entry is pinned |
| `user` | Reference to the owning user |
| `createdAt` | Creation timestamp |
| `updatedAt` | Last update timestamp |

Each entry is associated with its owner, allowing the backend to restrict access to user-specific information.

---

## Security and Validation

ContextOS implements several backend security measures:

- Password hashing with bcryptjs.
- JWT authentication for protected routes.
- Zod schemas for request validation.
- User-specific access checks for knowledge entries.
- Helmet security middleware.
- CORS configuration.
- Environment variables for sensitive configuration.

**Important:** Never commit `.env` files, database credentials or JWT secrets to version control.

---

## Future Scope

Potential areas for future development include:

- More advanced knowledge retrieval.
- Additional ways to organise personal information.
- Enhanced cross-category discovery.
- Further improvements to the user experience.

These are future possibilities and are not part of the current MVP.

---

## Current Project Status

ContextOS is an actively developed personal knowledge management application. Its current MVP focuses on authentication, structured knowledge entry management, organisation, search and filtering, and dashboard-based access to saved information.

---

## Author

**Shree Thalkari**

GitHub: [@ShreeThalkari](https://github.com/ShreeThalkari)

Project Repository: [ContextOS](https://github.com/ShreeThalkari/ContextOS)

---

*ContextOS — Everything worth remembering, in one place.*