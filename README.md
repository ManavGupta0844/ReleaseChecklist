# Release Checklist Tool

## Overview

Release Checklist Tool is a simple single-page application that helps developers manage and track release processes. Each release consists of a set of predefined steps, and the overall status of the release is automatically determined based on the completion of those steps.

---

## Features

* View a list of all releases
* Create a new release with name, date, and optional notes
* Track progress using a checklist of steps
* Automatically computed release status:

  * Planned: no steps completed
  * Ongoing: some steps completed
  * Done: all steps completed
* Update additional information for a release
* Delete a release

---

## Tech Stack

Frontend:

* React (Vite)
* Tailwind CSS
* Axios
* React Router

Backend:

* Node.js
* Express.js
* Sequelize ORM

Database:

* PostgreSQL (Neon)

---

## Project Structure

```
releaseCheck/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── api.js
│   └── index.html
```

---

## Installation and Setup

### Prerequisites

* Node.js installed
* PostgreSQL database (or Neon account)

---

### Backend Setup

```
cd backend
npm install
```

Create a `.env` file in the backend folder:

```
DB_URI=your_postgresql_connection_string
```

Run the backend server:

```
node server.js
```

Server will start on:

```
http://localhost:5000
```

---

### Frontend Setup

```
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## API Endpoints

Base URL:

```
/api/releases
```

Endpoints:

* GET `/api/releases`
  Fetch all releases

* POST `/api/releases`
  Create a new release

* PATCH `/api/releases/:id/steps`
  Update checklist steps

* PATCH `/api/releases/:id`
  Update additional information

* DELETE `/api/releases/:id`
  Delete a release

---

## Database Schema

### Release Table

```
Release {
  id: integer (primary key)
  name: string (required)
  date: datetime (required)
  additionalInfo: text (optional)
  steps: JSON array of booleans
  createdAt: datetime
  updatedAt: datetime
}
```

---

## Release Status Logic

The release status is computed dynamically based on steps:

* If no steps are completed → Planned
* If some steps are completed → Ongoing
* If all steps are completed → Done

---

## Deployment

Frontend:

* Deploy using Vercel or Netlify

Backend:

* Deploy using Render

Database:

* Hosted on Neon

---

## Future Improvements

* Responsive UI enhancements
* Better status indicators (badges/colors)
* Confirmation dialogs for actions
* Unit and integration tests
* Docker support

---

## Author

Manav Gupta
