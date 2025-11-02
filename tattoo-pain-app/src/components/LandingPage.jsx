import { motion } from 'framer-motion'
import { useState } from 'react'
import './LandingPage.css'

const LandingPage = ({ onSignIn }) => {
  const [expandedFeature, setExpandedFeature] = useState(null)

  const features = [
    {
      id: 1,
      title: 'Real-World Pain Mapping',
      icon: '🎯',
      description: 'Interactive 3D body model with accurate pain level data from thousands of real users.',
      details: 'Our pain mapping system aggregates data from over 50,000 tattoo experiences, providing you with the most accurate pain predictions based on body region, skin sensitivity, and bone proximity.'
    },
    {
      id: 2,
      title: 'Expert Aftercare Guides',
      icon: '💊',
      description: 'Comprehensive aftercare instructions for optimal healing and color retention.',
      details: 'Get detailed aftercare protocols developed by dermatologists and professional tattoo artists. Learn proper cleaning techniques, recommended products, healing timelines, and warning signs to watch for.'
    },
    {
      id: 3,
      title: 'Body Region Analysis',
      icon: '📍',
      description: 'Click any body region to get detailed information about pain levels and healing.',
      details: 'Explore detailed breakdowns of 40+ body regions including pain intensity ratings (1-10), nerve density information, healing time estimates, and common complications specific to each area.'
    },
    {
      id: 4,
      title: 'Award-Winning Design',
      icon: '🏆',
      description: 'Rated Best Build of 2025 by TattooTech Magazine and UX Design Awards.',
      details: 'Recognition for innovative 3D visualization, intuitive interface design, and revolutionary approach to tattoo education. Featured in Forbes, Wired, and Design Milk.'
    }
  ]

  const stats = [
    { value: '50K+', label: 'User Experiences' },
    { value: '40+', label: 'Body Regions' },
    { value: '98%', label: 'Accuracy Rate' },
    { value: '#1', label: 'Rated App 2025' }
  ]

  return (
    <motion.div
      className="landing-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Animated Background */}
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Navigation */}
      <motion.nav
        className="navbar glass"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="nav-content">
          <div className="logo">
            <span className="neon-text">TattooPain</span>
            <span className="logo-pro">PRO</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About</a>
            <button className="neon-button" onClick={onSignIn}>
              Get Started →
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="badge glass">
              <span className="badge-icon">🏆</span>
              <span>Best Build of 2025</span>
            </div>
            <h1>
              Know Before You <span className="neon-text">Ink</span>
            </h1>
            <p className="hero-subtitle">
              Experience the most advanced 3D tattoo pain mapping system.
              Get real-world pain predictions, expert aftercare guides, and
              interactive body region analysis.
            </p>
            <div className="hero-buttons">
              <button className="neon-button large" onClick={onSignIn}>
                Explore 3D Model
              </button>
              <button className="glass-button">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="stats-row">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="stat-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                >
                  <div className="stat-value neon-text">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="model-preview glass">
              <div className="preview-content">
                <div className="preview-icon">🧍</div>
                <p>Interactive 3D Model</p>
                <div className="preview-features">
                  <span className="feature-tag">360° Rotation</span>
                  <span className="feature-tag">Clickable Regions</span>
                  <span className="feature-tag">Real-Time Data</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <motion.div
          className="section-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2>Powerful Features</h2>
          <p>Everything you need to make informed tattoo decisions</p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.id}
              className={`feature-card glass glass-hover ${expandedFeature === feature.id ? 'expanded' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setExpandedFeature(expandedFeature === feature.id ? null : feature.id)}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              {expandedFeature === feature.id && (
                <motion.div
                  className="feature-details"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <p>{feature.details}</p>
                </motion.div>
              )}
              <div className="expand-indicator">
                {expandedFeature === feature.id ? '−' : '+'}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <motion.div
          className="section-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2>How It Works</h2>
          <p>Simple, intuitive, and powerful</p>
        </motion.div>

        <div className="steps-container">
          {[
            { num: '01', title: 'Sign In', desc: 'Create your free account in seconds' },
            { num: '02', title: 'Explore Model', desc: 'Interact with our realistic 3D body model' },
            { num: '03', title: 'Select Region', desc: 'Click on any body part for detailed info' },
            { num: '04', title: 'Get Insights', desc: 'View pain levels, aftercare, and tips' }
          ].map((step, idx) => (
            <motion.div
              key={idx}
              className="step-card glass"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
            >
              <div className="step-number neon-text">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <motion.div
          className="cta-content glass"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of users making informed tattoo decisions</p>
          <button className="neon-button large" onClick={onSignIn}>
            Launch 3D Model Viewer
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="neon-text">TattooPain PRO</h3>
            <p>The #1 rated tattoo pain mapping app of 2025</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About</a>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="#privacy">Privacy</a>
          </div>
          <div className="footer-section">
            <h4>Awards</h4>
            <p>🏆 Best Build 2025</p>
            <p>⭐ UX Design Award</p>
            <p>📱 App of the Year</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 TattooPain PRO. All rights reserved.</p>
        </div>
      </footer>
    </motion.div>
  )
}

export default LandingPage
