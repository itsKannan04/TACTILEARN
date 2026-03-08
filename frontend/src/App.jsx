import React from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { Mic, BookOpen, ClipboardList, Home as HomeIcon } from 'lucide-react'
import Home from './pages/Home'
import VoiceAssistant from './pages/VoiceAssistant'
import Lessons from './pages/Lessons'
import Quiz from './pages/Quiz'

const navLinks = [
  { to: '/', label: 'Home', icon: HomeIcon, exact: true },
  { to: '/voice', label: 'Voice', icon: Mic },
  { to: '/lessons', label: 'Lessons', icon: BookOpen },
  { to: '/quiz', label: 'Quiz', icon: ClipboardList },
]

function Layout() {
  const location = useLocation()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Skip to content */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top nav */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <NavLink to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                <span className="text-xl font-bold text-gray-900">MALP</span>
              </NavLink>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex space-x-8">
              <NavLink to="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Home
              </NavLink>
              <NavLink to="/lessons" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Lessons
              </NavLink>
              <NavLink to="/quiz" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Quiz
              </NavLink>
              <NavLink to="/voice" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Voice Assistant
              </NavLink>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                Sign In
              </button>
              <button className="btn-primary">
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden border-t border-gray-200">
          <nav className="px-4 py-2 space-y-1">
            <NavLink to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              Home
            </NavLink>
            <NavLink to="/lessons" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              Lessons
            </NavLink>
            <NavLink to="/quiz" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              Quiz
            </NavLink>
            <NavLink to="/voice" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              Voice Assistant
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voice" element={<VoiceAssistant />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="*" element={
            <div className="max-w-xl mx-auto px-6 py-20 text-center">
              <h1 className="text-8xl font-bold mb-4" style={{ color: 'var(--text-muted)' }}>404</h1>
              <p className="text-xl mb-8" style={{ color: 'var(--text-secondary)' }}>Page not found</p>
              <NavLink to="/" className="btn-primary" style={{ textDecoration: 'none' }}>
                ← Go home
              </NavLink>
            </div>
          } />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
