import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import DashboardPage from './pages/DashboardPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import SearchPage from './pages/SearchPage'
import SchemeDetailsPage from './pages/SchemeDetailsPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import ProfilePage from './pages/ProfilePage'
import SavedSchemesPage from './pages/SavedSchemesPage'
import NotificationsPage from './pages/NotificationsPage'
import SettingsPage from './pages/SettingsPage'
import ProtectedRoute from './components/auth/ProtectedRoute'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><LandingPage /></Layout>} />
      <Route path="/login" element={<Layout hideFooter><LoginPage /></Layout>} />
      <Route path="/register" element={<Layout hideFooter><RegisterPage /></Layout>} />
      <Route path="/forgot-password" element={<Layout hideFooter><ForgotPasswordPage /></Layout>} />
      <Route path="/dashboard" element={<Layout hideFooter><ProtectedRoute><DashboardPage /></ProtectedRoute></Layout>} />
      <Route path="/profile" element={<Layout hideFooter><ProtectedRoute><ProfilePage /></ProtectedRoute></Layout>} />
      <Route path="/saved-schemes" element={<Layout hideFooter><ProtectedRoute><SavedSchemesPage /></ProtectedRoute></Layout>} />
      <Route path="/notifications" element={<Layout hideFooter><ProtectedRoute><NotificationsPage /></ProtectedRoute></Layout>} />
      <Route path="/settings" element={<Layout hideFooter><ProtectedRoute><SettingsPage /></ProtectedRoute></Layout>} />
      <Route path="/admin" element={<Layout hideFooter><ProtectedRoute><AdminDashboardPage /></ProtectedRoute></Layout>} />
      <Route path="/search" element={<Layout><SearchPage /></Layout>} />
      <Route path="/scheme/:id" element={<Layout><SchemeDetailsPage /></Layout>} />
      <Route path="/about" element={<Layout><AboutPage /></Layout>} />
      <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
      <Route path="*" element={<Layout hideFooter><NotFoundPage /></Layout>} />
    </Routes>
  )
}
