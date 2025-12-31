import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthLayout from './components/AuthLayout';
import Login from './components/Login';
import SignUp from './components/SignUp';
import AdminDashboard from './components/AdminDashboard'; 
import MaintenanceDashboard from './components/MaintenanceDashboard';

// Student Components
import Layout from "./components/Layout"; // This has your Header & Tabs
import StudentDashboard from './components/StudentDashboard'; // This is your Complaint List
import Submit from "./components/Submit";
import Profile from "./components/Profile";

function App() {
  return (
    <Routes>
      {/* Auth Pages (Login + Signup) */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      {/* Admin Dashboard */}
      <Route path="/admin-dashboard" element={<AdminDashboard />} />

      {/* Maintenance Dashboard */}
      <Route path="/maintenance-dashboard" element={<MaintenanceDashboard />} />

      {/* ✅ STUDENT DASHBOARD ROUTES (Fixed)
         The 'Layout' component wraps all these routes, providing the Header & Tabs.
      */}
      <Route element={<Layout />}>
        {/* When user goes to /student-dashboard, show the Complaint List */}
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        
        {/* These are the other tabs */}
        <Route path="/submit" element={<Submit />} />
        <Route path="/profile" element={<Profile />} />
        
        {/* Redirect /complaint to /student-dashboard to fix broken links */}
        <Route path="/complaint" element={<Navigate to="/student-dashboard" replace />} />
      </Route>

      {/* Redirect root to /login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}

export default App;