import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiGithub, FiTwitter, FiInstagram, FiLinkedin, FiSend } from 'react-icons/fi'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) {
      alert('Thank you for subscribing!')
      setEmail('')
    }
  }

  return (
    <footer style={{
      backgroundColor: 'var(--bg-main)',
      borderTop: '1px solid var(--border)',
      color: 'var(--text-primary)',
      paddingTop: '60px',
      paddingBottom: '30px'
    }}>
      <div className="container">
        <div className="row g-4" style={{ marginBottom: '40px' }}>
          
          {/* Brand Info */}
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

          {/* Quick Links */}
          <div className="col-6 col-lg-2">
            <h6 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem' }}>Platform</h6>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Accommodation', 'Roommates', 'Travel Planner', 'Explore City', 'Local Guides', 'Dashboard'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(' ', '')}`}
                    style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textDecoration: 'none', transition: 'var(--transition)' }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h6 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '16px', fontSize: '0.95rem' }}>Company</h6>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['About Us', 'Contact', 'Blog', 'Privacy Policy', 'Terms of Service', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link
                    to="#"
                    style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textDecoration: 'none', transition: 'var(--transition)' }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscription */}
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

        {/* Bottom Bar */}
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
  )
}