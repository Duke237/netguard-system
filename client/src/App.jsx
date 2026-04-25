import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import AuthPage from './pages/AuthPage'
import ProtectedRoute from './components/ProtectedRoute'
import NetGuardLayout from './layouts/NetGuardLayout'
import NetGuardDashboard from './pages/NetGuardDashboard'
import NetGuardMonitoring from './pages/NetGuardMonitoring'
import NetGuardAlerts from './pages/NetGuardAlerts'
import NetGuardReports from './pages/NetGuardReports'
import NetGuardAnalytics from './pages/NetGuardAnalytics'
import NetGuardSettings from './pages/NetGuardSettings'
import NetGuardProfile from './pages/NetGuardProfile'

function HomeRedirect() {
  // Entry routing depends ONLY on localStorage auth state
  const hasLocalSession = !!localStorage.getItem('currentUser')
  return <Navigate to={hasLocalSession ? '/dashboard' : '/login'} replace />
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Entry: auto route based on session */}
          <Route path="/" element={<HomeRedirect />} />

          {/* Authentication Routes */}
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
          <Route path="/auth" element={<AuthPage />} />

          {/* NetGuard Dashboard (protected) */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <NetGuardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<NetGuardDashboard />} />
            <Route path="monitoring" element={<NetGuardMonitoring />} />
            <Route path="alerts" element={<NetGuardAlerts />} />
            <Route path="reports" element={<NetGuardReports />} />
            <Route path="analytics" element={<NetGuardAnalytics />} />
            <Route path="settings" element={<NetGuardSettings />} />
            <Route path="profile" element={<NetGuardProfile />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
