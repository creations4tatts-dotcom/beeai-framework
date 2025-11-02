import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LandingPage from './components/LandingPage'
import ModelViewer from './components/ModelViewer'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showViewer, setShowViewer] = useState(false)

  const handleSignIn = () => {
    setIsAuthenticated(true)
    setShowViewer(true)
  }

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {!showViewer ? (
          <LandingPage key="landing" onSignIn={handleSignIn} />
        ) : (
          <ModelViewer key="viewer" />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
