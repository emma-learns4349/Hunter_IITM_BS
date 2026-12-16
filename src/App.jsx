import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';

import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/Home';
import Clubs from './pages/clubs/Clubs';
import ClubDetails from './pages/clubs/ClubDetails';
import Houses from './pages/houses/Houses';
import HouseDetails from './pages/houses/HouseDetails';
import Events from './pages/events/Events';
import EventDetails from './pages/events/EventDetails';

import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';

import StudentDashboard from './pages/student/StudentDashboard';
import MyActivities from './pages/student/MyActivities';
import MyEvents from './pages/student/MyEvents';
import MyClubs from './pages/student/MyClubs';
import Profile from './pages/student/Profile';

import AdminDashboard from './pages/admin/AdminDashboard';
import Participants from './pages/admin/Participants';
import Reports from './pages/admin/Reports';
import ManageClubs from './pages/admin/ManageClubs';
import ManageHouses from './pages/admin/ManageHouses';
import ManageEvents from './pages/admin/ManageEvents';
import Attendance from './pages/admin/Attendance';
import ManageStudents from './pages/admin/ManageStudents';

import { Navigate } from 'react-router-dom';
import { FEATURES } from './config/features';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Pages */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/clubs/:id" element={<ClubDetails />} />
            <Route
              path="/houses"
              element={FEATURES.HOUSES ? <Houses /> : <Navigate to="/" replace />}
            />
            <Route
              path="/houses/:id"
              element={FEATURES.HOUSES ? <HouseDetails /> : <Navigate to="/" replace />}
            />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
          </Route>

          {/* Auth Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Student Portal */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRole="Student">
                <DashboardLayout role="student" />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="clubs" element={<MyClubs />} />
            <Route path="events" element={<MyEvents />} />
            <Route path="activities" element={<MyActivities />} />
          </Route>

          {/* Admin Portal */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="Admin">
                <DashboardLayout role="admin" />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="clubs" element={<ManageClubs />} />
            <Route
              path="houses"
              element={FEATURES.HOUSES ? <ManageHouses /> : <Navigate to="/admin/dashboard" replace />}
            />
            <Route path="events" element={<ManageEvents />} />
            <Route path="students" element={<ManageStudents />} />
            <Route path="participants" element={<Participants />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}