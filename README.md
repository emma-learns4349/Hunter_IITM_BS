# HUNTER — IIT Madras BS Community Portal

<p align="center">
  <strong>Beyond Academics. Into Community.</strong>
</p>

<p align="center">
  A centralized student community platform for discovering clubs, houses, events, activities, and student participation at IIT Madras BS.
</p>

---

## About HUNTER

**HUNTER** is a student community and event management web application designed for students of the IIT Madras BS Degree Programme.

The platform aims to bring student communities, clubs, houses, events, and activities together under one digital platform.

Students can explore communities, discover upcoming events, view club information, explore houses, and track their participation through a personalized student dashboard.

Administrators can use a dedicated dashboard to monitor events, clubs, houses, students, participants, attendance, and community engagement.

HUNTER aims to make student engagement more accessible, organized, and transparent.

## Project Objectives

- Create a centralized platform for IITM BS student communities.
- Provide a directory of student clubs and houses.
- Display upcoming events and activities.
- Enable students to explore and register for events.
- Provide personalized student dashboards.
- Provide administrative dashboards and analytics.
- Track student participation and attendance.
- Monitor house activities and leaderboard performance.
- Improve communication between students, clubs, houses, and administrators.

---

# Features

## 1. Public Website

### Homepage
- HUNTER branding and navigation.
- Featured events.
- Upcoming activities.
- Featured clubs.
- Houses overview.
- Community announcements.
- Quick navigation to important sections.

### Clubs Directory
- Explore student clubs.
- Search clubs.
- Browse clubs by category.
- View club descriptions.
- View club membership information.
- Open individual club profiles.

### Individual Club Pages
- Club information and description.
- Club category.
- Faculty mentor information.
- Membership information.
- Club events and activities.
- Club gallery and achievements.

### Houses Directory

HUNTER includes the following 12 house names in its initial demo dataset:

1. Bandipur
2. Corbett
3. Gir
4. Kanha
5. Kaziranga
6. Nallamala
7. Namdapha
8. Nilgiri
9. Pichavaram
10. Saranda
11. Sundarbans
12. Wayanad

### Individual House Pages
- House name and identity.
- House description.
- House motto.
- House members.
- House points.
- House achievements.
- House activities.
- House leaderboard.

### Events Section
- Upcoming events.
- Event categories.
- Event descriptions.
- Event banners.
- Event dates and timings.
- Venue information.
- Registration information.
- Participant capacity.
- Individual event details.

### Activities Section
- Student activities.
- Workshops.
- Community participation.
- Activity information.

---

## 2. Authentication

HUNTER includes the following authentication interfaces:

- Login page.
- Student signup page.
- Forgot password page.
- Student and administrator dashboard navigation.

The current authentication implementation is for frontend demonstration only.

Production authentication, password security, email verification, and role validation will be implemented with the backend.

---

## 3. Student Dashboard

The student dashboard provides a personalized overview of student participation.

### Dashboard Features

- Welcome section.
- Student profile.
- My clubs.
- My house.
- Registered events.
- My activities.
- Participation statistics.
- House points.
- Recent activities.

### Student Modules

| Module | Description |
|---|---|
| Dashboard | Personal overview |
| My Profile | Student information |
| My Clubs | Joined clubs |
| My Events | Registered events |
| My Activities | Activity history |

---

## 4. Administrator Dashboard

The administrator dashboard provides an overview of community activities and management features.

### Dashboard Analytics

- Total students.
- Total events.
- Total participants.
- Active clubs.
- Monthly event statistics.
- House-wise participation.
- Event participation trends.

### Administrative Modules

| Module | Functionality |
|---|---|
| Overview | Dashboard analytics |
| Events | Manage events |
| Clubs | Manage clubs |
| Houses | Manage houses |
| Students | Manage student information |
| Participants | View event participants |
| Attendance | Track attendance |
| Reports | View reports and analytics |

---

# Technology Stack

HUNTER currently uses the following technologies:

### Frontend

| Technology | Purpose |
|---|---|
| React.js | User interface development |
| JavaScript (ES6+) | Application logic |
| Vite | Development server and build tool |
| React Router DOM | Client-side routing |
| CSS3 | Styling and layouts |
| Lucide React | Icons |
| Recharts | Data visualization |

### Planned Backend

| Technology | Purpose |
|---|---|
| Python | Backend development |
| FastAPI | REST API development |
| PostgreSQL | Relational database |
| SQLAlchemy | Database ORM |
| Alembic | Database migrations |
| Secure sessions / JWT | Authentication and authorization |

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm

---

# Project Architecture

```text
HUNTER/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   │
│   ├── assets/
│   │   ├── hero.png
│   │   └── images/
│   │
│   ├── components/
│   │   ├── ClubCard.jsx
│   │   ├── EventCard.jsx
│   │   ├── Footer.jsx
│   │   ├── HouseCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── SearchBar.jsx
│   │   └── StatCard.jsx
│   │
│   ├── data/
│   │   └── mockdata.js
│   │
│   ├── layouts/
│   │   ├── DashboardLayout.jsx
│   │   └── MainLayout.jsx
│   │
│   ├── pages/
│   │   │
│   │   ├── activities/
│   │   │   └── Activities.jsx
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Attendance.jsx
│   │   │   ├── ManageClubs.jsx
│   │   │   ├── ManageEvents.jsx
│   │   │   ├── ManageHouses.jsx
│   │   │   ├── ManageStudents.jsx
│   │   │   ├── Participants.jsx
│   │   │   └── Reports.jsx
│   │   │
│   │   ├── auth/
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   │
│   │   ├── clubs/
│   │   │   ├── Clubs.jsx
│   │   │   ├── Clubs.css
│   │   │   ├── ClubDetails.jsx
│   │   │   └── ClubDetails.css
│   │   │
│   │   ├── events/
│   │   │   ├── Events.jsx
│   │   │   └── EventDetails.jsx
│   │   │
│   │   ├── houses/
│   │   │   ├── Houses.jsx
│   │   │   ├── Houses.css
│   │   │   ├── HouseDetails.jsx
│   │   │   └── HouseDetails.css
│   │   │
│   │   ├── student/
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── MyClubs.jsx
│   │   │   ├── MyEvents.jsx
│   │   │   └── MyActivities.jsx
│   │   │
│   │   └── Home.jsx
│   │
│   ├── styles/
│   │   ├── cards.css
│   │   ├── dashboard.css
│   │   ├── global.css
│   │   └── navbar.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

# Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/clubs` | Clubs directory |
| `/clubs/:id` | Club details |
| `/houses` | Houses directory |
| `/houses/:id` | House details |
| `/events` | Events listing |
| `/events/:id` | Event details |
| `/activities` | Activities |
| `/login` | Login |
| `/signup` | Student registration |
| `/forgot-password` | Password recovery |
| `/student/dashboard` | Student dashboard |
| `/student/profile` | Student profile |
| `/student/clubs` | My clubs |
| `/student/events` | My events |
| `/student/activities` | My activities |
| `/admin/dashboard` | Admin dashboard |
| `/admin/clubs` | Manage clubs |
| `/admin/houses` | Manage houses |
| `/admin/events` | Manage events |
| `/admin/students` | Manage students |
| `/admin/participants` | Manage participants |
| `/admin/attendance` | Attendance |
| `/admin/reports` | Reports |

---

# UI/UX Design System

HUNTER follows a university-inspired visual identity.

### Color Palette

| Color | Hex Code | Usage |
|---|---|---|
| IITM-inspired Maroon | `#800000` | Primary branding |
| Warm Cream | `#FAF7F2` | Background |
| Charcoal | `#272323` | Typography |
| Muted Gold | `#B69A61` | Highlights |
| White | `#FFFFFF` | Cards and surfaces |
| Warm Grey | `#E9E4DC` | Borders and backgrounds |

### Design Principles

- Clean and professional interface.
- Consistent navigation.
- Responsive layouts.
- Reusable UI components.
- Clear typography.
- Data-driven dashboards.
- Minimal animations.
- Accessible colour contrast.
- Consistent spacing and visual hierarchy.

The design takes inspiration from institutional university portals and uses IIT Madras-inspired colours. The project is independently developed and is not an official IIT Madras service.

---

# Getting Started

Follow these steps to run HUNTER locally.

### Prerequisites

Install the following:

- Node.js (compatible with the installed Vite version).
- npm.
- Visual Studio Code.
- Git.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd Hunter_Frontend_Ready
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the localhost URL displayed in your terminal by Vite.

Usually:

```text
http://localhost:5173
```

---

# Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production frontend |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

# Demo Data and Current Implementation

The current frontend prototype uses locally defined demonstration data.

The following data is maintained in:

```text
src/data/mockdata.js
```

It contains:

- Club information.
- House information.
- Event information.
- Student profile information.
- Student dashboard statistics.
- Administrator dashboard statistics.

**Important:** The numbers, names, event dates, and participation figures in the prototype are illustrative demonstration data. They should not be treated as verified IIT Madras institutional records.

The current project is a frontend-only prototype.

It does not yet have:

- A production backend.
- A connected PostgreSQL database.
- Secure user authentication.
- Real-time event registration.
- Persistent event and attendance records.
- Live institutional analytics.

---

  <br/>
  Discover. Participate. Connect. Lead.
  <br/><br/>
  Built with ❤️ for the student community.
</p>
