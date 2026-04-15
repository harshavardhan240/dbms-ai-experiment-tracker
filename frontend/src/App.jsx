import { Routes, Route, Navigate } from 'react-router-dom'
import Login     from './pages/Login.jsx'
import Signup    from './pages/Signup.jsx'
import Dashboard from './pages/Dashboard.jsx'
import LandingPage from './pages/LandingPage.jsx'

// Simple guard — redirects to /login if not logged in
function PrivateRoute({ children }) {
  const user = localStorage.getItem('user_id')
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/"        element={<LandingPage />} />
      <Route path="/login"   element={<Login />} />
      <Route path="/signup"  element={<Signup />} />
      <Route path="/dashboard" element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}