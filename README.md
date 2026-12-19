# Smart Healthcare Management System

A React, Express, and MongoDB application for patient, doctor, and administrator workflows.

## Project layout

- `frontend/` contains the React application built with Vite.
- `backend/` contains the Express API and MongoDB connection setup.
- `storage/uploads/` is reserved for local development uploads and is excluded from source control.
- `docs/` is reserved for API and project documentation.

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB running locally or a MongoDB connection string

## Start the backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

Update `backend/.env` if MongoDB is not available at the example local URI.

## Start the frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend and backend are separate npm projects. Feature folders are placeholders; the healthcare workflows have not been implemented yet.
