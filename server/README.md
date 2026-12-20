# ContextOS — Backend

The backend API for **ContextOS**, a personal knowledge and memory management platform.

Built with Node.js, Express, and MongoDB, the backend manages user authentication, knowledge-entry operations, data validation, and communication with the database.

## Tech Stack

- **Node.js** — JavaScript runtime
- **Express 5** — Backend web framework
- **MongoDB** — NoSQL database
- **Mongoose** — MongoDB object modelling
- **JWT** — Token-based authentication
- **bcryptjs** — Password hashing
- **Zod** — Request data validation
- **Helmet** — HTTP security headers
- **CORS** — Cross-origin resource sharing

## Features

- User registration and login
- Password hashing and verification
- JWT-based authentication
- Protected API routes
- Create, retrieve, update, and delete knowledge entries
- User-specific data access
- Entry categorisation and tagging
- Search, filtering, and pagination
- Dashboard statistics and recent entries
- Request validation
- Centralised error handling

## Project Structure

```text
server/
├── src/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── app.js
│   └── index.js
├── package.json
└── .env
```

### Folder Responsibilities

| Directory / File | Responsibility |
|---|---|
| `config/` | Database and application configuration |
| `controller/` | Handles incoming requests and sends responses |
| `middleware/` | Authentication, request processing, and error handling |
| `models/` | Mongoose schemas and database models |
| `routes/` | Defines API endpoints and connects middleware/controllers |
| `services/` | Contains application and business logic |
| `validators/` | Validates incoming request data using Zod |
| `app.js` | Configures the Express application and middleware |
| `index.js` | Initialises the server and database connection |

## Application Architecture

ContextOS follows a layered backend architecture that separates HTTP request handling, business logic, validation, and database operations.

### Request Flow

```text
Client Application
       |
       v
   Axios Request
       |
       v
   Express Routes
       |
       v
   Middleware
       |
       v
   Controller
       |
       v
    Service
       |
       v
    Mongoose
       |
       v
    MongoDB
```

- **Routes** define the available API endpoints.
- **Middleware** handles authentication and other request-processing tasks.
- **Validators** ensure incoming data meets the expected structure and rules.
- **Controllers** handle HTTP requests and responses.
- **Services** contain the application's business logic.
- **Models** define how application data is represented in MongoDB.

This separation improves maintainability, readability, and testability.

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database (local or MongoDB Atlas)

### Installation

Navigate to the backend directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secure_jwt_secret
```

| Variable | Description |
|---|---|
| `PORT` | Port on which the backend server runs |
| `MONGO_URI` | MongoDB connection string |
| `CLIENT_URL` | Allowed frontend origin for CORS |
| `JWT_SECRET` | Secret used for JWT signing and verification |

Do not commit the `.env` file or expose your database credentials and JWT secret.

### Run the Development Server

```bash
npm run dev
```

### Run the Production Server

```bash
npm start
```

The backend API runs at:

```text
http://localhost:5000
```

API endpoints are prefixed with `/api`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve the authenticated user's information |

### Knowledge Entries

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/knowledge` | Create a knowledge entry |
| GET | `/api/knowledge` | Retrieve knowledge entries |
| GET | `/api/knowledge/:id` | Retrieve a specific entry |
| PATCH | `/api/knowledge/:id` | Update an entry |
| DELETE | `/api/knowledge/:id` | Delete an entry |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Retrieve dashboard statistics and recent entries |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API availability |

## Authentication

ContextOS uses JSON Web Tokens (JWT) to authenticate users and protect private API endpoints.

The authentication process:

1. A user registers or logs in using their credentials.
2. The backend verifies the credentials.
3. Passwords are securely hashed using bcryptjs and verified during login.
4. A JWT is issued after successful authentication.
5. The frontend stores the token and includes it in protected API requests using the Bearer token authorization scheme.
6. Authentication middleware verifies the token before allowing access to protected resources.

Knowledge entries are associated with their respective owners, and backend access checks ensure users can only access their own data.

## Data Validation and Security

The backend uses multiple mechanisms to improve API security and data integrity:

- **Zod:** Validates incoming request data.
- **bcryptjs:** Hashes user passwords.
- **JWT:** Provides token-based authentication.
- **Helmet:** Applies security-related HTTP headers.
- **CORS:** Controls which frontend origins can access the API.
- **Ownership checks:** Restrict knowledge-entry access to the authenticated owner.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the server in development mode |
| `npm start` | Starts the server |

## Related Repository

[ContextOS — GitHub](https://github.com/ShreeThalkari/ContextOS)

For frontend setup and complete project information, refer to the root project README and `client/README.md`.

---

**ContextOS — Everything worth remembering, in one place.**