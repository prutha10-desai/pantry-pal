import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { MotionConfig } from 'framer-motion'
import RecipeGenerator from './components/RecipeGenerator'
import SavedRecipes from './components/SavedRecipes'
import ChatBot from './components/ChatBot'
import Login from './components/Login'
import Register from './components/Register'
import Home, { DashboardContent } from './components/Home'
import IngredientsPage from './components/IngredientsPage'
import About from './components/About'
import Landing from './components/Landing'
import { getApiBase } from './apiBase'

const API_BASE = getApiBase()

export default function App() {
  const [user, setUser] = useState(null)
  const [authMode, setAuthMode] = useState('landing') // 'landing' | 'login' | 'register'
  const [currentPage, setCurrentPage] = useState('dashboard') // 'dashboard', 'ingredients', 'browse', 'saved', 'chat'

  // Shared pantry quantities state (persisted in localStorage)
  const [quantities, setQuantities] = useState(() => {
    try {
      const stored = localStorage.getItem('pantryQuantities')
      return stored ? JSON.parse(stored) : {}
    } catch { return {} }
  })

  useEffect(() => {
    localStorage.setItem('pantryQuantities', JSON.stringify(quantities))
  }, [quantities])

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (err) {
        console.error('Failed to parse user data:', err)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
  }, [])

  useEffect(() => {
    const validateSession = async () => {
      const token = localStorage.getItem('token')
      if (!token) return

      try {
        await axios.get(`${API_BASE}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          setUser(null)
        }
      }
    }

    validateSession()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    setCurrentPage('dashboard')
  }

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    setAuthMode('login')
  }

  const handleRegisterSuccess = (userData) => {
    setUser(userData)
    setAuthMode('login')
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen overflow-x-clip bg-cream font-sans text-ink">
      {!user ? (
        authMode === 'landing' ? (
          <Landing
            onLogin={() => setAuthMode('login')}
            onSignup={() => setAuthMode('register')}
          />
        ) : authMode === 'login' ? (
          <Login
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => setAuthMode('register')}
            onBackHome={() => setAuthMode('landing')}
          />
        ) : (
          <Register
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => setAuthMode('login')}
            onBackHome={() => setAuthMode('landing')}
          />
        )
      ) : (
        <Home user={user} currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} onUserUpdate={(updated) => { setUser(updated); localStorage.setItem('user', JSON.stringify(updated)); }} quantities={quantities}>
          {currentPage === 'dashboard' && <DashboardContent onNavigate={setCurrentPage} quantities={quantities} />}
          {currentPage === 'ingredients' && <IngredientsPage quantities={quantities} setQuantities={setQuantities} />}
          {currentPage === 'browse' && <RecipeGenerator user={user} />}
          {currentPage === 'saved' && <SavedRecipes onNavigate={setCurrentPage} />}
          {currentPage === 'chat' && <ChatBot user={user} />}
          {currentPage === 'about' && <About />}
        </Home>
      )}
    </div>
    </MotionConfig>
  )
}
