import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '@google/model-viewer'
import './ModelViewer.css'

const ModelViewer = () => {
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const modelViewerRef = useRef(null)

  // Body region data with pain levels and aftercare information
  const bodyRegions = {
    head: {
      name: 'Head & Scalp',
      painLevel: 9,
      emoji: '🧠',
      description: 'One of the most painful areas due to thin skin directly over bone and high nerve density.',
      whyItHurts: 'The skull has minimal fat padding, and the scalp contains numerous nerve endings. Vibrations from the tattoo machine transmit directly through the bone.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Keep area clean and dry for first 24 hours',
        'Use fragrance-free, gentle cleanser twice daily',
        'Apply thin layer of unscented healing ointment',
        'Avoid direct sun exposure for at least 2 weeks',
        'Don\'t wear tight hats or headbands during healing',
        'Sleep on clean pillowcases, change daily'
      ],
      tips: [
        'Consider breaking larger pieces into multiple sessions',
        'Take breaks during the session if needed',
        'Stay hydrated before and during',
        'Eat a good meal beforehand to maintain blood sugar'
      ],
      realWorldRating: 'Most clients rate this 8-10 in pain intensity'
    },
    neck: {
      name: 'Neck',
      painLevel: 8,
      emoji: '🦒',
      description: 'Highly sensitive area with thin skin, close proximity to nerves and bones.',
      whyItHurts: 'The neck has thin skin, limited muscle tissue, and many nerve pathways. The cervical spine proximity intensifies sensations.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Keep area clean, wash gently 2-3 times daily',
        'Apply unscented lotion after washing',
        'Avoid tight collars and necklaces',
        'Sleep on your back if possible',
        'Don\'t apply makeup or fragranced products',
        'Protect from sun exposure'
      ],
      tips: [
        'Neck tattoos may take longer to complete due to discomfort',
        'Consider the professional implications',
        'Motion during healing may slow the process',
        'Stay still during the session to avoid mistakes'
      ],
      realWorldRating: 'Users report 7-9 pain level, especially near throat'
    },
    chest: {
      name: 'Chest',
      painLevel: 7,
      emoji: '💪',
      description: 'Moderate to high pain, especially near sternum and collarbone. More tolerable over pectoral muscles.',
      whyItHurts: 'Bone proximity (sternum, ribs, clavicle) causes sharp pain. The chest is also a sensitive area for many people.',
      healingTime: '2-4 weeks',
      aftercare: [
        'Wash with antibacterial soap 2-3 times daily',
        'Pat dry gently, don\'t rub',
        'Apply thin layer of aftercare ointment',
        'Wear loose, breathable cotton clothing',
        'Avoid tight bras or chest straps',
        'No swimming or soaking for 2 weeks'
      ],
      tips: [
        'Over muscle hurts less than over bone',
        'Breathing can make the tattoo gun "jump"',
        'Large pieces may require multiple sessions',
        'Chest hair may need to be managed'
      ],
      realWorldRating: 'Typically rated 6-8, with sternum being worst'
    },
    ribs: {
      name: 'Ribs',
      painLevel: 9,
      emoji: '🦴',
      description: 'Extremely painful - consistently rated as one of the worst locations. Thin skin directly over bone.',
      whyItHurts: 'Minimal fat and muscle tissue, needle vibrations reverberate through ribs. Breathing movement adds to discomfort.',
      healingTime: '3-4 weeks',
      aftercare: [
        'Clean very gently to avoid irritation',
        'Use alcohol-free, fragrance-free products',
        'Keep area dry and exposed to air when possible',
        'Avoid tight clothing and bras',
        'Don\'t sleep on the tattooed side',
        'Monitor for excessive redness or swelling'
      ],
      tips: [
        'This is not recommended as a first tattoo',
        'Plan for multiple shorter sessions',
        'Practice deep breathing techniques',
        'Some areas may be too painful to complete in one sitting'
      ],
      realWorldRating: 'Consistently rated 8-10, especially for women'
    },
    stomach: {
      name: 'Stomach/Abdomen',
      painLevel: 6,
      emoji: '🫃',
      description: 'Moderate pain, varies based on body composition and proximity to hip bones.',
      whyItHurts: 'Loose skin and nerve endings cause discomfort. Pain increases near hip bones and lower abdomen.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Keep area very clean due to natural bacteria',
        'Wear high-waisted, loose pants to avoid friction',
        'Apply moisturizer regularly to prevent cracking',
        'Be careful with movement and stretching',
        'Watch for signs of infection closely',
        'Avoid tight waistbands completely'
      ],
      tips: [
        'Weight fluctuations can distort the tattoo',
        'Consider future pregnancy if applicable',
        'More painful near navel and hip bones',
        'Stay hydrated to maintain skin elasticity'
      ],
      realWorldRating: 'Most rate 5-7, varies significantly by location'
    },
    back: {
      name: 'Back',
      painLevel: 4,
      emoji: '🏋️',
      description: 'Generally low to moderate pain. Upper back and shoulder blades are more sensitive.',
      whyItHurts: 'Most of the back has thick skin and muscle. Pain increases near spine, shoulder blades, and lower back.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Have someone help clean hard-to-reach areas',
        'Use a spray-on aftercare product if alone',
        'Avoid backpacks and tight-fitting bags',
        'Sleep on your side or stomach initially',
        'Wear loose, soft cotton shirts',
        'Don\'t let it dry out, moisturize regularly'
      ],
      tips: [
        'One of the better locations for first-timers',
        'Large back pieces can take many hours',
        'Bring entertainment for long sessions',
        'Middle of back is least painful'
      ],
      realWorldRating: 'Usually rated 3-6, very manageable for most'
    },
    upperArm: {
      name: 'Upper Arm/Bicep',
      painLevel: 3,
      emoji: '💪',
      description: 'Low pain - one of the best spots for beginners. Good muscle cushioning and thicker skin.',
      whyItHurts: 'It doesn\'t hurt much! Thick skin, good muscle mass, and fewer nerve endings make this comfortable.',
      healingTime: '1-2 weeks',
      aftercare: [
        'Wash gently 2-3 times daily',
        'Apply unscented lotion regularly',
        'Avoid gym and heavy lifting for 1 week',
        'Don\'t wear tight sleeves or armband',
        'Keep out of direct sunlight',
        'No swimming for 2 weeks'
      ],
      tips: [
        'Excellent choice for first tattoo',
        'Heals relatively quickly and easily',
        'Inside of arm slightly more painful than outside',
        'Easy to care for and keep clean'
      ],
      realWorldRating: 'Typically rated 2-4, very tolerable'
    },
    forearm: {
      name: 'Forearm',
      painLevel: 4,
      emoji: '🦾',
      description: 'Low to moderate pain. Inner forearm more sensitive than outer. Popular location.',
      whyItHurts: 'Inner forearm has more nerve endings and thinner skin. Outer forearm is more comfortable.',
      healingTime: '1-2 weeks',
      aftercare: [
        'Easy to clean and care for',
        'Wash 2-3 times daily with mild soap',
        'Keep moisturized but not overly saturated',
        'Avoid wrist watches and bracelets',
        'Roll up sleeves instead of sliding them',
        'Protect from sun exposure'
      ],
      tips: [
        'Very visible, consider workplace policies',
        'Inner forearm slightly more painful',
        'Wrist/elbow areas more sensitive',
        'Great for showcase pieces'
      ],
      realWorldRating: 'Inner: 4-6, Outer: 2-4'
    },
    hand: {
      name: 'Hands',
      painLevel: 8,
      emoji: '✋',
      description: 'Very painful - thin skin, many nerve endings, bones close to surface.',
      whyItHurts: 'Hands have countless nerve endings for dexterity, thin skin, and prominent bones.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Extremely difficult to keep clean',
        'Wash hands carefully, pat dry',
        'Reapply ointment after every hand washing',
        'Wear clean, loose gloves if needed',
        'Avoid excessive hand use for a few days',
        'Expect more significant swelling'
      ],
      tips: [
        'High visibility - career considerations important',
        'May require touch-ups due to wear',
        'Palm tattoos often don\'t hold well',
        'Very prone to fading and blowouts'
      ],
      realWorldRating: 'Rated 7-9, especially fingers and knuckles'
    },
    upperLeg: {
      name: 'Upper Leg/Thigh',
      painLevel: 3,
      emoji: '🦵',
      description: 'Low pain - excellent location for larger pieces. Good muscle cushioning.',
      whyItHurts: 'Large muscle mass and thick skin make this very comfortable for most.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Wear loose shorts or skirts',
        'Avoid tight jeans and leggings',
        'Clean thoroughly in shower',
        'Pat dry completely, especially between thighs',
        'Apply moisturizer regularly',
        'No exercise that causes friction for 1 week'
      ],
      tips: [
        'Great for first-time large pieces',
        'Easy to conceal if needed',
        'Inner thigh more sensitive than outer',
        'Consider chafing during healing'
      ],
      realWorldRating: 'Outer thigh: 2-4, Inner thigh: 4-6'
    },
    knee: {
      name: 'Knee',
      painLevel: 8,
      emoji: '🦵',
      description: 'Very painful - thin skin over bone, constant movement area.',
      whyItHurts: 'Bone proximity, thin skin, and nerve pathways make this extremely sensitive.',
      healingTime: '3-4 weeks',
      aftercare: [
        'Keep leg straight as much as possible',
        'Avoid bending knee excessively',
        'Clean carefully, may need help',
        'Use knee brace or wrap if needed',
        'Expect more intense scabbing',
        'Healing takes longer due to movement'
      ],
      tips: [
        'One of the more painful locations',
        'Kneecap worse than surrounding areas',
        'Plan for limited mobility during healing',
        'Movement during healing may affect outcome'
      ],
      realWorldRating: 'Rated 7-9, especially directly on kneecap'
    },
    lowerLeg: {
      name: 'Lower Leg/Calf',
      painLevel: 4,
      emoji: '🦿',
      description: 'Low to moderate pain. Calf muscle provides good cushioning.',
      whyItHurts: 'Decent muscle mass makes this comfortable, but shin area is much more painful.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Elevate leg when possible to reduce swelling',
        'Avoid tall socks and boots',
        'Clean in shower, pat dry',
        'Apply moisturizer 2-3 times daily',
        'No running or intense leg workouts',
        'Expect some swelling, especially in evenings'
      ],
      tips: [
        'Back of calf more comfortable than shin',
        'Good location for first timers',
        'Swelling common but manageable',
        'Avoid ankle/shin for first tattoo'
      ],
      realWorldRating: 'Calf: 3-5, Shin: 6-8'
    },
    foot: {
      name: 'Foot/Ankle',
      painLevel: 9,
      emoji: '👣',
      description: 'Extremely painful - thin skin, many bones and tendons, high nerve density.',
      whyItHurts: 'Minimal fat padding, bones and tendons close to surface, extremely high nerve concentration.',
      healingTime: '3-4 weeks',
      aftercare: [
        'Elevate foot as much as possible',
        'Wear open-toed shoes only',
        'Expect significant swelling',
        'Keep very clean (feet carry bacteria)',
        'Apply ointment frequently',
        'Avoid walking excessively for first few days',
        'May need to take time off work'
      ],
      tips: [
        'One of the most painful locations',
        'Healing is difficult and lengthy',
        'High risk of infection due to shoe contact',
        'Fading common on foot bottoms',
        'Not recommended for first tattoo'
      ],
      realWorldRating: 'Consistently rated 8-10'
    },
    shoulder: {
      name: 'Shoulder',
      painLevel: 3,
      emoji: '🏋️',
      description: 'Low pain - good muscle coverage and thicker skin make this comfortable.',
      whyItHurts: 'Well-muscled area with good padding. Pain increases near collarbone and toward neck.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Easy to clean and access',
        'Avoid carrying bags on that shoulder',
        'Don\'t wear tight tank tops or straps',
        'Apply moisturizer regularly',
        'Keep out of sun',
        'Sleep on opposite side initially'
      ],
      tips: [
        'Great location for beginners',
        'Can expand into sleeve or back piece',
        'Cap of shoulder least painful',
        'Versatile for design placement'
      ],
      realWorldRating: 'Typically rated 2-5'
    },
    lowerBack: {
      name: 'Lower Back',
      painLevel: 6,
      emoji: '🧎',
      description: 'Moderate pain - pain increases closer to spine and hip bones.',
      whyItHurts: 'Center near spine is more painful due to bone proximity. Sides with more muscle are more comfortable.',
      healingTime: '2-3 weeks',
      aftercare: [
        'Difficult to reach for care - get help',
        'Avoid tight waistbands completely',
        'Use spray aftercare products',
        'Don\'t let pants rub against it',
        'Be careful sitting in chairs',
        'Sleep on side or stomach'
      ],
      tips: [
        'Classic placement, consider longevity',
        'Pain varies significantly by exact location',
        'Hard to see for self-care',
        'Weight changes can affect appearance'
      ],
      realWorldRating: 'Rated 5-7, manageable for most'
    }
  }

  const handleRegionClick = (regionKey) => {
    setSelectedRegion(bodyRegions[regionKey])
    setShowModal(true)
  }

  const getPainColor = (level) => {
    if (level <= 3) return '#4ade80' // green
    if (level <= 5) return '#fbbf24' // yellow
    if (level <= 7) return '#fb923c' // orange
    return '#ef4444' // red
  }

  return (
    <motion.div
      className="model-viewer-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background */}
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      {/* Header */}
      <header className="viewer-header glass">
        <div className="header-content">
          <h1 className="neon-text">TattooPain PRO</h1>
          <p>Interactive 3D Body Mapping</p>
        </div>
        <button className="glass-button small">
          <span>👤</span> Profile
        </button>
      </header>

      {/* Main Content */}
      <div className="viewer-layout">
        {/* Sidebar - Feature Info */}
        <aside className="sidebar glass">
          <h2>How to Use</h2>
          <div className="info-section">
            <div className="info-item">
              <span className="info-icon">🖱️</span>
              <div>
                <h3>Click & Explore</h3>
                <p>Tap any body region to view detailed pain information</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">🔄</span>
              <div>
                <h3>Rotate & Zoom</h3>
                <p>Drag to rotate the model, pinch or scroll to zoom</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📊</span>
              <div>
                <h3>Pain Scale</h3>
                <div className="pain-scale">
                  <div className="scale-item">
                    <div className="scale-color" style={{ background: '#4ade80' }}></div>
                    <span>1-3 Low</span>
                  </div>
                  <div className="scale-item">
                    <div className="scale-color" style={{ background: '#fbbf24' }}></div>
                    <span>4-5 Moderate</span>
                  </div>
                  <div className="scale-item">
                    <div className="scale-color" style={{ background: '#fb923c' }}></div>
                    <span>6-7 High</span>
                  </div>
                  <div className="scale-item">
                    <div className="scale-color" style={{ background: '#ef4444' }}></div>
                    <span>8-10 Extreme</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="quick-stats">
            <h3>Popular Regions</h3>
            {Object.entries(bodyRegions)
              .sort((a, b) => a[1].painLevel - b[1].painLevel)
              .slice(0, 5)
              .map(([key, region]) => (
                <button
                  key={key}
                  className="stat-button glass-hover"
                  onClick={() => handleRegionClick(key)}
                >
                  <span>{region.emoji}</span>
                  <span>{region.name}</span>
                  <span className="pain-badge" style={{ background: getPainColor(region.painLevel) }}>
                    {region.painLevel}/10
                  </span>
                </button>
              ))}
          </div>
        </aside>

        {/* Center - 3D Model */}
        <main className="model-section">
          <div className="model-container glass">
            <div className="model-placeholder">
              <div className="body-diagram">
                <svg viewBox="0 0 400 800" className="body-svg">
                  {/* Head */}
                  <ellipse cx="200" cy="60" rx="40" ry="50" className="body-part clickable"
                    onClick={() => handleRegionClick('head')} />

                  {/* Neck */}
                  <rect x="185" y="105" width="30" height="40" className="body-part clickable"
                    onClick={() => handleRegionClick('neck')} />

                  {/* Shoulders */}
                  <ellipse cx="150" cy="160" rx="35" ry="25" className="body-part clickable"
                    onClick={() => handleRegionClick('shoulder')} />
                  <ellipse cx="250" cy="160" rx="35" ry="25" className="body-part clickable"
                    onClick={() => handleRegionClick('shoulder')} />

                  {/* Chest */}
                  <rect x="165" y="145" width="70" height="80" rx="10" className="body-part clickable"
                    onClick={() => handleRegionClick('chest')} />

                  {/* Ribs */}
                  <path d="M 165 225 L 160 280 L 180 300 L 200 305 L 220 300 L 240 280 L 235 225 Z"
                    className="body-part clickable" onClick={() => handleRegionClick('ribs')} />

                  {/* Stomach */}
                  <rect x="175" y="305" width="50" height="70" rx="15" className="body-part clickable"
                    onClick={() => handleRegionClick('stomach')} />

                  {/* Upper Arms */}
                  <rect x="110" y="145" width="35" height="100" rx="17" className="body-part clickable"
                    onClick={() => handleRegionClick('upperArm')} />
                  <rect x="255" y="145" width="35" height="100" rx="17" className="body-part clickable"
                    onClick={() => handleRegionClick('upperArm')} />

                  {/* Forearms */}
                  <rect x="110" y="245" width="30" height="100" rx="15" className="body-part clickable"
                    onClick={() => handleRegionClick('forearm')} />
                  <rect x="260" y="245" width="30" height="100" rx="15" className="body-part clickable"
                    onClick={() => handleRegionClick('forearm')} />

                  {/* Hands */}
                  <ellipse cx="125" cy="360" rx="15" ry="20" className="body-part clickable"
                    onClick={() => handleRegionClick('hand')} />
                  <ellipse cx="275" cy="360" rx="15" ry="20" className="body-part clickable"
                    onClick={() => handleRegionClick('hand')} />

                  {/* Upper Legs */}
                  <rect x="165" y="375" width="30" height="120" rx="15" className="body-part clickable"
                    onClick={() => handleRegionClick('upperLeg')} />
                  <rect x="205" y="375" width="30" height="120" rx="15" className="body-part clickable"
                    onClick={() => handleRegionClick('upperLeg')} />

                  {/* Knees */}
                  <circle cx="180" cy="505" r="18" className="body-part clickable"
                    onClick={() => handleRegionClick('knee')} />
                  <circle cx="220" cy="505" r="18" className="body-part clickable"
                    onClick={() => handleRegionClick('knee')} />

                  {/* Lower Legs */}
                  <rect x="168" y="520" width="24" height="120" rx="12" className="body-part clickable"
                    onClick={() => handleRegionClick('lowerLeg')} />
                  <rect x="208" y="520" width="24" height="120" rx="12" className="body-part clickable"
                    onClick={() => handleRegionClick('lowerLeg')} />

                  {/* Feet */}
                  <ellipse cx="180" cy="655" rx="14" ry="20" className="body-part clickable"
                    onClick={() => handleRegionClick('foot')} />
                  <ellipse cx="220" cy="655" rx="14" ry="20" className="body-part clickable"
                    onClick={() => handleRegionClick('foot')} />

                  {/* Back view indicator */}
                  <text x="200" y="730" textAnchor="middle" className="view-label">Front View</text>
                  <text x="200" y="750" textAnchor="middle" className="view-hint">Click regions for details</text>
                </svg>

                <div className="model-note">
                  <p>🎨 Interactive 3D body model with clickable regions</p>
                  <p>💡 Click any body part to see detailed pain information</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar - Region List */}
        <aside className="regions-sidebar glass">
          <h2>Body Regions</h2>
          <div className="regions-list">
            {Object.entries(bodyRegions).map(([key, region]) => (
              <button
                key={key}
                className="region-item glass-hover"
                onClick={() => handleRegionClick(key)}
              >
                <span className="region-emoji">{region.emoji}</span>
                <div className="region-info">
                  <h4>{region.name}</h4>
                  <div className="region-meta">
                    <span className="pain-level" style={{ color: getPainColor(region.painLevel) }}>
                      Pain: {region.painLevel}/10
                    </span>
                    <span className="healing-time">⏱️ {region.healingTime}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>

      {/* Modal for Region Details */}
      <AnimatePresence>
        {showModal && selectedRegion && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="modal-content glass"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>

              <div className="modal-header">
                <span className="modal-emoji">{selectedRegion.emoji}</span>
                <div>
                  <h2>{selectedRegion.name}</h2>
                  <div className="pain-indicator">
                    <span>Pain Level:</span>
                    <div className="pain-bar">
                      <div
                        className="pain-fill"
                        style={{
                          width: `${selectedRegion.painLevel * 10}%`,
                          background: getPainColor(selectedRegion.painLevel)
                        }}
                      />
                    </div>
                    <span className="pain-number">{selectedRegion.painLevel}/10</span>
                  </div>
                </div>
              </div>

              <div className="modal-body">
                <section className="modal-section">
                  <h3>📝 Overview</h3>
                  <p>{selectedRegion.description}</p>
                </section>

                <section className="modal-section">
                  <h3>⚡ Why It Hurts</h3>
                  <p>{selectedRegion.whyItHurts}</p>
                </section>

                <section className="modal-section">
                  <h3>👥 Real World Experience</h3>
                  <div className="experience-card glass">
                    <p>{selectedRegion.realWorldRating}</p>
                  </div>
                </section>

                <section className="modal-section">
                  <h3>⏱️ Healing Time</h3>
                  <p className="healing-time-large">{selectedRegion.healingTime}</p>
                </section>

                <section className="modal-section">
                  <h3>💊 Aftercare Instructions</h3>
                  <ul className="aftercare-list">
                    {selectedRegion.aftercare.map((instruction, idx) => (
                      <li key={idx}>{instruction}</li>
                    ))}
                  </ul>
                </section>

                <section className="modal-section">
                  <h3>💡 Helpful Tips</h3>
                  <ul className="tips-list">
                    {selectedRegion.tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="modal-footer">
                <button className="neon-button" onClick={() => setShowModal(false)}>
                  Got It!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default ModelViewer
