import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { DashboardProvider } from './context/DashboardContext'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DashboardProvider>
          <Routes>
            {/* Login route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Redirect root to today */}
            <Route path="/" element={<Navigate to="/today" replace />} />

            {/* Today route */}
            <Route path="/today" element={<DashboardPage />} />

            {/* Dynamic date route */}
            <Route path="/:date" element={<DashboardPage />} />
          </Routes>
        </DashboardProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
