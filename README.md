# ContextOS

### Everything worth remembering, in one place.

ContextOS is a personal knowledge and memory management platform that helps individuals capture, organise, and revisit useful information from different aspects of their lives.

From personal ideas and travel experiences to articles, learning resources, and everyday discoveries, ContextOS provides a centralised space to keep information organised and accessible.

## Screenshots and Demo

### Dashboard
![Dashboard](./Project%20Screenshots/dashboard.png)

### My Space
![My Space](./Project%20Screenshots/my_space.png)

### Entry Details
![Entry Details](./Project%20Screenshots/entry_details.png)

### Capture Something
![Capture Something](./Project%20Screenshots/capture_something.png)

## Features

- **User Authentication:** Register and log in securely using JWT-based authentication.
- **Personal Dashboard:** View personal statistics and recently created entries.
- **Knowledge Management:** Create, view, edit, and delete knowledge entries.
- **Categories and Tags:** Organise information using custom categories and tags.
- **Search and Filtering:** Find saved information through search and filtering.
- **Pin Important Entries:** Keep frequently referenced entries accessible.
- **Reference Links:** Save source URLs alongside entries.
- **Entry Types:** Classify information as notes, articles, videos, websites, books, ideas, or other types.
- **Personal Data Isolation:** Users can access and manage their own entries.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Validation | Zod |
| Security | Helmet, CORS |

## Application Architecture

ContextOS follows a client-server architecture with a layered backend structure.

### High-Level Architecture

```text
              USER
                |
                v
       React Frontend (Vite)
                |
                v
          Axios API Client
                |
                v
        Express REST API
                |
         +------+------+
         |             |
         v             v
     Middleware     Routes
         |             |
         +------+------+
                |
                v
           Controllers
                |
                v
             Services
                |
                v
         Mongoose Models
                |
                v
             MongoDB
```

### Backend Request Flow

1. The frontend sends an HTTP request through Axios.
2. Express routes direct the request to the appropriate endpoint.
3. Middleware handles authentication and request processing.
4. Controllers handle the request and coordinate the application logic.
5. Services execute the relevant business logic.
6. Mongoose models interact with MongoDB.
7. The backend returns an HTTP response to the frontend.

### Project Structure

```text
ContextOS/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   └── knowledge/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── index.js
│   └── package.json
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB local installation or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ShreeThalkari/ContextOS.git
cd ContextOS
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secure_jwt_secret
```

Start the backend development server:

```bash
npm run dev
```

The backend will typically run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will typically be available at:

```text
http://localhost:5173
```

## Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Generate a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Start the backend in development mode |
| `npm start` | Start the backend application |

## API Overview

All API endpoints use the `/api` prefix.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get authenticated user details |
| POST | `/api/knowledge` | Create an entry |
| GET | `/api/knowledge` | Retrieve entries |
| GET | `/api/knowledge/:id` | Retrieve a specific entry |
| PATCH | `/api/knowledge/:id` | Update an entry |
| DELETE | `/api/knowledge/:id` | Delete an entry |
| GET | `/api/dashboard` | Retrieve dashboard data |
| GET | `/api/health` | Check API availability |

## AI-Assisted Development Experience — CodeZero

CodeZero (Code0), developed by Frigga Cloud Labs, was used as an AI-assisted development workspace during the development of ContextOS.

The development workflow involved using repository context and AI-assisted planning to understand the application structure, explore implementation approaches, and accelerate selected backend development tasks.

### Key Activities

1. **Application Architecture and Technical Planning**
   - Explored the proposed MERN application structure.
   - Worked through the separation of frontend and backend responsibilities.
   - Planned a layered backend architecture using routes, middleware, controllers, services, and models.
   - Considered authentication, validation, and user-specific data access in the design.

2. **Backend Project Scaffolding**
   - Used AI-assisted development to establish the initial Express backend structure.
   - Generated and reviewed the application entry points and package configuration.
   - Set up ES module configuration and development scripts.
   - Organised the backend into maintainable directories.

3. **MongoDB and Environment Configuration**
   - Worked on the MongoDB connection configuration using Mongoose.
   - Set up environment-based configuration for database connectivity and application settings.
   - Reviewed the separation of configuration values from application code.

4. **Middleware and API Foundation**
   - Generated and reviewed initial Express middleware configuration.
   - Set up JSON request parsing, Helmet, and CORS configuration.
   - Worked on centralised 404 and error-handling middleware.
   - Created the initial health-check API endpoint.

### Development Approach

AI-generated suggestions and code were reviewed and integrated into the project as part of the development process. The implementation was refined through development, debugging, and manual verification rather than relying on generated output without review.

The AI-assisted workflow helped accelerate initial implementation while providing an opportunity to understand application architecture, backend responsibilities, and code organisation.

## Security Considerations

- Passwords are hashed before being stored.
- Protected endpoints use JWT authentication.
- Zod is used for request validation.
- Helmet adds HTTP security headers.
- CORS is configured for frontend-backend communication.
- User-specific access checks protect individual resources.
- Environment variables are used for sensitive configuration.

## Current Project Scope

ContextOS currently focuses on personal information capture, organisation, and retrieval through structured knowledge entries.

The current version provides authentication, entry management, categories, tags, search, filtering, pinning, and dashboard statistics.

## Future Scope

Potential future improvements may include richer information capture and more advanced ways to retrieve and connect saved information.

## Author

**Shree Thalkari**

GitHub: [@ShreeThalkari](https://github.com/ShreeThalkari)

Project Repository: [ContextOS](https://github.com/ShreeThalkari/ContextOS)

---

**ContextOS — Everything worth remembering, in one place.**