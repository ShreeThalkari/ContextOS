# ContextOS — Frontend

The frontend application for **ContextOS**, a personal knowledge and memory management platform.

Built with React and Vite, the interface allows users to capture, organise, search, and revisit information through a centralised personal space.

## Tech Stack

- **React 19** — Component-based UI
- **Vite** — Development server and build tool
- **Tailwind CSS 4** — Styling and responsive layouts
- **React Router** — Client-side routing
- **Axios** — HTTP requests to the backend API
- **Lucide React** — Icons

## Features

- User registration and login
- Dashboard with personal statistics and recent entries
- Create, view, edit, and delete entries
- Organise entries using categories and tags
- Search and filter saved entries
- Pin important entries
- Reference links and source-type information
- Responsive interface with a dark visual theme

## Project Structure

```text
client/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── dashboard/
│   │   └── knowledge/
│   ├── context/
│   ├── layouts/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Folder Responsibilities

| Directory | Responsibility |
|---|---|
| `components/` | Reusable UI components |
| `components/dashboard/` | Dashboard-specific components |
| `components/knowledge/` | Entry-related components |
| `context/` | Shared application state and context |
| `layouts/` | Common page layouts |
| `pages/` | Application pages |
| `routes/` | Route configuration and protection |
| `services/` | Backend API communication |
| `assets/` | Static frontend assets |

## Getting Started

### Prerequisites

- Node.js and npm
- ContextOS backend configured and running

### Installation

Navigate to the frontend directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

This variable specifies the backend API base URL.

### Run the Development Server

```bash
npm run dev
```

The Vite development server will start, typically at:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run lint` | Runs ESLint |
| `npm run preview` | Previews the production build locally |

## Backend Integration

The frontend communicates with the ContextOS backend through Axios services.

The backend handles authentication, data validation, business logic, and database operations. Protected API requests use JWT-based authentication.

For backend setup and API documentation, refer to the root project README.

## Related Repository

[ContextOS — GitHub](https://github.com/ShreeThalkari/ContextOS)

---

**ContextOS — Everything worth remembering, in one place.**