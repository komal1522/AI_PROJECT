import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CandidateProvider } from './context/CandidateContext'
import Navigation from './components/Navigation'
import AuthGuard from './components/AuthGuard'
import LandingPage from './pages/LandingPage'
import ChatPage from './pages/ChatPage'
import DashboardPage from './pages/DashboardPage'
import CandidateFormPage from './pages/CandidateFormPage'

function App() {
  return (
    <CandidateProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route 
              path="/chat" 
              element={
                <AuthGuard requireAuth={false}>
                  <ChatPage />
                </AuthGuard>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <AuthGuard requireAuth={false}>
                  <DashboardPage />
                </AuthGuard>
              } 
            />
            <Route 
              path="/form" 
              element={
                <AuthGuard requireAuth={false}>
                  <CandidateFormPage />
                </AuthGuard>
              } 
            />
          </Routes>
        </div>
      </Router>
    </CandidateProvider>
  )
}

export default App
