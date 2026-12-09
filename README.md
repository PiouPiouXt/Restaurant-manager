# 🍽️ Restaurant Manager

A full-stack restaurant management application built from scratch with React, TypeScript, and Node.js.

This project is part of my journey to strengthen my frontend and backend development skills through practical implementation, software architecture, and real-world application development.

**Development approach:** Built from scratch with AI assistance, hands-on experimentation, and continuous learning.

---

## 🚀 Project Overview

Restaurant Manager is a web application designed to manage restaurant information through an interactive interface.

The project started as a React application and progressively evolved into a more structured application, introducing advanced React patterns, TypeScript, CRUD operations, and a REST API backend.

The main objective is not only to build a functional application but also to understand the engineering concepts behind modern web development.

## ✨ Features

### Frontend

- Restaurant listing and management.
- Search restaurants by name.
- Filter restaurants by cuisine.
- Filter restaurants by availability (open/closed).
- Restaurant detail pages.
- Create new restaurants.
- Update existing restaurant information.
- Delete restaurants.
- Reusable and modular React components.
- Type-safe form handling.
- Centralized application state management.

### Backend — In Development

- REST API architecture.
- Node.js and Express.js server.
- TypeScript backend implementation.
- PostgreSQL database integration.
- Prisma ORM.
- CRUD API endpoints.
- Data validation and error handling.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Static typing |
| React Router | Application navigation |
| Context API | Global state management |
| useReducer | Complex state management |
| Custom Hooks | Reusable application logic |
| CSS / Tailwind CSS | Styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| Git & GitHub | Version control |

## 🧠 Learning Journey & Technical Concepts

This project is also a practical learning environment where I apply concepts from TypeScript and Advanced React lessons.

### TypeScript

- Type aliases and interfaces.
- Union types and literal types.
- Type-safe component props.
- Event handling and function typing.
- Type-safe state management.
- TypeScript integration with React.

### Advanced React

- Component architecture and separation of concerns.
- Props and component composition.
- React Hooks (`useState`, `useEffect`, `useCallback`).
- Context API and global state management.
- `useReducer` for complex state transitions.
- Custom Hooks for reusable logic.
- React Router and dynamic routes.
- Controlled forms and form validation.
- CRUD operations and immutable state updates.
- Asynchronous data fetching and API integration.

### Backend Development

- REST API principles and HTTP methods.
- Client-server architecture.
- Express routing and controllers.
- Service-layer architecture.
- PostgreSQL database management.
- Prisma ORM and database migrations.
- Environment variables and application configuration.
- API validation and error handling.

## 🏗️ Project Architecture

The application follows a separation-of-concerns approach.

```text
restaurant-manager/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── provider/
│       ├── reducers/
│       ├── hooks/
│       ├── services/
│       ├── pages/
│       └── types/
│
└── backend/
    ├── prisma/
    └── src/
        ├── config/
        ├── controllers/
        ├── services/
        ├── routes/
        ├── middlewares/
        ├── types/
        ├── app.ts
        └── server.ts
```

*Note: The backend architecture represents the planned structure and is still being implemented.*

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### 1. Clone the repository

```bash
git clone https://github.com/PiouPiouXt/Restaurant-manager.git
cd restaurant-manager
```

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Configure your environment variables in a `.env` file:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/restaurant_manager"
```

Backend server and Prisma setup are currently in progress.

## 🤖 AI-Assisted Development

AI tools were used as development assistants throughout this project.

They helped with:

- Understanding advanced React and TypeScript concepts.
- Exploring software architecture and design decisions.
- Debugging TypeScript and React errors.
- Reviewing code and improving component structure.
- Understanding REST API and database concepts.

All implementation steps were approached as learning opportunities, with a focus on understanding the code rather than simply generating it.

## 🎯 Project Goals

- Strengthen React and TypeScript fundamentals.
- Understand advanced React architecture and state management.
- Build a complete CRUD application.
- Learn backend development with Node.js and Express.
- Understand REST API communication.
- Integrate PostgreSQL into a full-stack application.
- Develop practical software engineering skills applicable to freelance and professional projects.

## 📌 Project Status

**Frontend:** Core functionality and CRUD operations implemented.

**Backend:** PostgreSQL environment configured; REST API implementation in progress.

**Database integration:** Prisma setup and database migrations are the next development milestones.

---

## 👨‍💻 Author

Developed as a personal learning and portfolio project.

**Focus:** Frontend Development · Full-Stack Development · React · TypeScript · Node.js

