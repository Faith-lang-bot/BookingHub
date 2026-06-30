import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import Signup from './pages/Signup/Signup';
import Calendar from './pages/Calendar';
import Admin from './pages/Admin';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout/MainLayout';
import BookingDetails from './components/Step/BookingDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES (NO SIDEBAR) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* PROTECTED ROUTES */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/booking/:id" element={<BookingDetails />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/admin" element={<Admin />} />

          </Route>
        </Route>

        {/* DEFAULT REDIRECT */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<h1>Page Not Found</h1>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;