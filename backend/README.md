# HUNTER — IIT Madras BS Community Portal (Backend)

Node.js, Express, and MongoDB REST API powering authentication, club memberships, event registrations, and student/admin portals for HUNTER.

---

## Folder Structure

```text
backend/
├── config/
│   └── db.js                 # MongoDB Atlas connection + DNS resolver config
├── middleware/
│   └── authMiddleware.js     # JWT verification (protect) & Admin role guard (adminOnly)
├── models/
│   ├── User.js               # Student & Admin schema (auth, rollNo, house, joinedClubs, registeredEvents)
│   ├── Club.js               # Club schema & member list tracking
│   └── Event.js              # Event schema, seat limits & registeredUsers tracking
├── routes/
│   ├── authRoutes.js         # Signup, login, and current user profile
│   ├── clubRoutes.js         # Club listing, details, join/leave toggle, admin create/delete
│   ├── eventRoutes.js        # Event listing, details, registration with seat checks, admin CRUD & participants
│   ├── studentRoutes.js      # Student dashboard KPIs, joined clubs, and registered events
│   └── adminRoutes.js        # Live admin dashboard metrics & house participation stats
├── seed.js                   # Database seeder for initial users, clubs, and events
├── server.js                 # Express app entry point & route mounting
├── .env                      # Environment variables (ignored by Git)
└── package.json              # Backend dependencies & scripts
```

---

## Features Implemented

* **JWT Authentication & RBAC:** Secure signup and login with `bcryptjs` password hashing and role-based access control (`Student` vs. `Admin`).
* **Clubs Management:** Public directory, club details with linked events, authenticated join/leave membership toggles, and admin club creation/deletion.
* **Events & Seat Enforcement:** Public event feed, duplicate-registration prevention, real-time seat-capacity validation, and admin event publishing/deletion.
* **Student Portal API:** Aggregated student dashboard returning live counts for registered events, joined clubs, and participation history.
* **Admin Analytics & Participants API:** Live MongoDB counts for total students, events, participants, active clubs, and per-event registered student rosters.
* **Cloud Database Ready:** Configured for MongoDB Atlas with automated seeding (`npm run seed`).

---

## Setup & How to Run Locally

1. **Navigate to the backend folder and install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create a `.env` file inside `backend/`:**
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/hunter_iitm_bs?retryWrites=true&w=majority
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

3. **(Optional) Seed initial clubs, events, and test accounts:**
   ```bash
   npm run seed
   ```
   * **Default Admin Login:** `admin@ds.study.iitm.ac.in` / `password123`

4. **Start the server:**
   ```bash
   npm run dev     # Development mode (nodemon)
   npm start       # Production mode
   ```
   The API runs at `http://localhost:5000` (health check: `GET /api/health`).

---

## API Endpoints Overview

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/auth/signup` | Public | Register a new student account |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `GET` | `/api/clubs` | Public | Get all clubs |
| `GET` | `/api/clubs/:id` | Public | Get single club details and its events |
| `POST` | `/api/clubs/:id/join` | Student/Auth | Toggle join or leave a club |
| `POST` | `/api/clubs` | Admin | Create a new club |
| `DELETE` | `/api/clubs/:id` | Admin | Delete a club |
| `GET` | `/api/events` | Public | Get all events |
| `GET` | `/api/events/:id` | Public | Get single event details |
| `POST` | `/api/events/:id/register` | Student/Auth | Register for an event (enforces seat limit) |
| `POST` | `/api/events` | Admin | Publish a new event |
| `GET` | `/api/events/:id/participants` | Admin | View registered students for an event |
| `DELETE` | `/api/events/:id` | Admin | Delete an event |
| `GET` | `/api/student/dashboard` | Student/Auth | Get student profile, stats, clubs, and events |
| `GET` | `/api/admin/stats` | Admin | Get live portal counts and house breakdown |