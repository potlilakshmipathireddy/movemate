import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  FiMapPin, FiUsers, FiNavigation, FiCompass, FiArrowRight, 
  FiSearch, FiStar, FiHome, FiMap, FiGithub, FiTwitter, 
  FiInstagram, FiLinkedin, FiSend 
} from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } })
}

const features = [
  { icon: FiHome, title: 'Find Accommodation', desc: 'Browse PGs, flats, and rooms with detailed amenity info.', to: '/accommodation' },
  { icon: FiUsers, title: 'Find Roommates', desc: 'Connect with compatible roommates by lifestyle and budget.', to: '/roommates' },
  { icon: FiNavigation, title: 'Plan Your Trip', desc: 'AI-powered travel planning with budgets and itineraries.', to: '/travel' },
  { icon: FiCompass, title: 'Explore the City', desc: 'Discover top attractions, hidden gems, and local culture.', to: '/explore' },
  { icon: FiMap, title: 'Local Guides', desc: 'Book expert local guides for an authentic experience.', to: '/guides' },
  { icon: FiStar, title: 'Reviews', desc: 'Read genuine reviews from the MOVEMATE community.', to: '/reviews' },
]

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad']

export default function Home() {
  const [searchCity, setSearchCity] = useState('')
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchCity.trim()) navigate(`/accommodation?city=${encodeURIComponent(searchCity.trim())}`)
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      alert('Thank you for subscribing!')
      setEmail('')
    }
  }

  return (
    <div style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* =========================================================
         1. HERO SECTION
         ========================================================= */}
      <section style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 120,
        paddingBottom: 60,
      }}>
        {/* Soft Background Accents */}
        <div style={{ position: 'absolute', top: '10%', left: '15%', width: 350, height: 350, background: 'rgba(0,0,0,0.02)', borderRadius: '50%', filter: 'blur(70px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '15%', width: 300, height: 300, background: 'rgba(0,0,0,0.02)', borderRadius: '50%', filter: 'blur(70px)', pointerEvents: 'none' }} />

        <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            <span className="mm-badge" style={{ marginBottom: 20, fontSize: '0.8rem', background: '#121212', color: '#FFFFFF', padding: '6px 16px' }}>
              🏠 Your Smart Moving Companion
            </span>
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}
            style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: 20, color: 'var(--text-primary)' }}>
            Find Homes.<br />
            <span>Find Roommates.</span><br />
            Move Smarter.
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
            style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.6 }}>
            MOVEMATE brings together accommodation listings, roommate matching, travel planning, and city exploration in one seamless platform.
          </motion.p>

          {/* Search Bar */}
          <motion.form variants={fadeUp} initial="hidden" animate="visible" custom={3}
            onSubmit={handleSearch}
            style={{
              background: 'var(--surface)',
              border: '1.5px solid var(--border)',
              borderRadius: 50,
              padding: '6px 6px 6px 20px',
              display: 'flex',
              alignItems: 'center',
              maxWidth: 520,
              margin: '0 auto 32px',
              gap: 8,
              boxShadow: 'var(--shadow-card)'
            }}>
            <FiSearch size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              value={searchCity}
              onChange={e => setSearchCity(e.target.value)}
              placeholder="Search by city, area..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.95rem',
                fontFamily: 'inherit',
                boxShadow: 'none'
              }}
            />
            <button type="submit" className="btn-primary-mm" style={{ padding: '10px 22px' }}>
              Search
            </button>
          </motion.form>

          {/* Popular Cities */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 50 }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginRight: 4, alignSelf: 'center', fontWeight: 600 }}>Popular:</span>
            {cities.slice(0, 6).map(city => (
              <button key={city} onClick={() => navigate(`/accommodation?city=${city}`)}
                className="btn-ghost-mm" style={{ padding: '5px 12px', fontSize: '0.8rem' }}>
                <FiMapPin size={12} /> {city}
              </button>
            ))}
          </motion.div>

          {/* Key Stats */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={5}
            style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
            {[
              { val: '500+', label: 'Listings' },
              { val: '200+', label: 'Roommates' },
              { val: '50+', label: 'Cities' },
              { val: '4.9★', label: 'Rating' },
            ].map(({ val, label }) => (
              <div key={label} style={{ textAlign: 'center', minWidth: 90 }}>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)' }}>{val}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2, fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         2. FEATURES GRID
         ========================================================= */}
      <section className="mm-section" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Everything You Need</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: 'var(--text-primary)' }}>One Platform, Endless Possibilities</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: 10, maxWidth: 500, margin: '10px auto 0' }}>
              From finding a room to planning your entire move, MOVEMATE has every tool you need.
            </p>
          </div>

          <div className="row g-4">
            {features.map(({ icon: Icon, title, desc, to }, i) => (
              <motion.div key={title} className="col-12 col-md-6 col-lg-4"
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.08}>
                <Link to={to} style={{ display: 'block', height: '100%', textDecoration: 'none' }}>
                  <div className="mm-card" style={{ padding: 28, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{
                        width: 48, height: 48,
                        background: '#121212',
                        color: '#FFFFFF',
                        borderRadius: 10,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        marginBottom: 18,
                      }}>
                        <Icon size={22} />
                      </div>
                      <h5 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>{title}</h5>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0, lineHeight: 1.5 }}>{desc}</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 20, color: '#121212', fontSize: '0.85rem', fontWeight: 700 }}>
                      Explore <FiArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
         3. CALL TO ACTION SECTION
         ========================================================= */}
      <section className="mm-section">
        <div className="container text-center">
          <div style={{
            background: 'var(--surface)',
            border: '1.5px solid var(--border)',
            borderRadius: 20, 
            padding: '50px 24px',
            boxShadow: 'var(--shadow-card)'
          }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: 14, color: 'var(--text-primary)' }}>
              Ready to Move Smarter?
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 28, maxWidth: 440, margin: '0 auto 28px' }}>
              Join thousands of happy movers who found their perfect home through MOVEMATE.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn-primary-mm">Get Started Free</Link>
              <Link to="/accommodation" className="btn-outline-mm">Browse Listings</Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
         4. INTEGRATED OFF-WHITE FOOTER (Single Instance)
         ========================================================= */}
      <footer style={{
        backgroundColor: 'var(--bg-main)',
        borderTop: '1px solid var(--border)',
        color: 'var(--text-primary)',
        paddingTop: '60px',
        paddingBottom: '30px',
        marginTop: 'auto'
      }}>
        <div className="container">
          <div className="row g-4" style={{ marginBottom: '40px' }}>
            
            {/* Brand Section */}
            <div className="col-12 col-lg-4">
              <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '16px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#121212',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  fontFamily: 'Space Grotesk, sans-serif'
                }}>
                  M
                </div>
                <span style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '1.2rem',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  color: '#121212'
                }}>
                  MOVEMATE
                </span>
              </Link>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', maxWidth: '300px' }}>
                Find Homes. Find Roommates. Move Smarter.<br />
                Your complete platform for seamless relocation.
              </p>
              
              {/* Social Icons */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                {[FiGithub, FiTwitter, FiInstagram, FiLinkedin].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'var(--transition)'
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Platform Navigation */}
            <div className="col-6 col-lg-2">
              <h6 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem' }}>Platform</h6>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { name: 'Accommodation', path: '/accommodation' },
                  { name: 'Roommates', path: '/roommates' },
                  { name: 'Travel Planner', path: '/travel' },
                  { name: 'Explore City', path: '/explore' },
                  { name: 'Local Guides', path: '/guides' },
                  { name: 'Dashboard', path: '/dashboard' }
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textDecoration: 'none' }}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="col-6 col-lg-2">
              <h6 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem' }}>Company</h6>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['About Us', 'Contact', 'Blog', 'Privacy Policy', 'Terms of Service', 'FAQ'].map((item) => (
                  <li key={item}>
                    <Link
                      to="#"
                      style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textDecoration: 'none' }}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Input */}
            <div className="col-12 col-lg-4">
              <h6 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem' }}>Stay in the Loop</h6>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '16px' }}>
                Get the latest listings, tips, and moving resources directly in your inbox.
              </p>
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  style={{
                    background: 'var(--surface)',
                    border: '1.5px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 14px',
                    fontSize: '0.875rem',
                    color: 'var(--text-primary)',
                    flex: 1,
                    outline: 'none'
                  }}
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  style={{
                    background: '#121212',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    width: '42px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  <FiSend size={16} />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div style={{
            borderTop: '1px solid var(--border)',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)'
          }}>
            <div>© {new Date().getFullYear()} MOVEMATE. All rights reserved.</div>
            <div>Built with <span style={{ color: '#DC2626' }}>♥</span> for smart movers</div>
          </div>
        </div>
      </footer>
    </div>
  )
}