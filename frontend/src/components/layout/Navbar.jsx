import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FiSearch, FiLogIn, FiUserPlus, FiUser, FiLogOut, FiMenu, FiX, FiChevronDown } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navLinks = [
    { name: 'Accommodation', path: '/accommodation' },
    { name: 'Roommates', path: '/roommates' },
    { name: 'Travel Planner', path: '/travel' },
    { name: 'Explore City', path: '/explore' },
    { name: 'Local Guides', path: '/guides' },
  ]

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: 'rgba(250, 249, 246, 0.92)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      height: '72px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: '#121212',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '1.2rem',
            fontFamily: 'Space Grotesk, sans-serif'
          }}>
            M
          </div>
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '1.25rem',
            fontWeight: 800,
            letterSpacing: '0.05em',
            color: '#121212'
          }}>
            MOVEMATE
          </span>
        </Link>

        {/* Navigation Links (Desktop) */}
        <div className="d-none d-lg-flex" style={{ alignItems: 'center', gap: '24px' }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.name}
                to={link.path}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#121212' : 'var(--text-secondary)',
                  textDecoration: 'none',
                  transition: 'var(--transition)',
                  borderBottom: isActive ? '2px solid #121212' : '2px solid transparent',
                  paddingBottom: '4px'
                }}
              >
                {link.name}
              </Link>
            )
          })}
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => navigate('/accommodation')}
            aria-label="Search listings"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'transparent',
              border: '1px solid var(--border)',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition)'
            }}
          >
            <FiSearch size={16} />
          </button>

          {isAuthenticated ? (
            /* User Profile Menu */
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  padding: '6px 14px',
                  borderRadius: '50px',
                  cursor: 'pointer'
                }}
              >
                <div style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: '#121212',
                  color: '#FFFFFF',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {user?.name?.split(' ')[0] || 'Account'}
                </span>
                <FiChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
              </button>

              {/* Dropdown Box */}
              {isDropdownOpen && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '120%',
                  width: '200px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  boxShadow: 'var(--shadow-card)',
                  padding: '8px 0',
                  zIndex: 1010
                }}>
                  <Link
                    to="/dashboard"
                    onClick={() => setIsDropdownOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 16px',
                      fontSize: '0.875rem',
                      color: 'var(--text-primary)',
                      textDecoration: 'none'
                    }}
                  >
                    <FiUser size={16} /> Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false)
                      handleLogout()
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 16px',
                      fontSize: '0.875rem',
                      color: '#DC2626',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <FiLogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Auth Actions */
            <div className="d-none d-sm-flex" style={{ alignItems: 'center', gap: '8px' }}>
              <Link to="/login" className="btn-outline-mm" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                <FiLogIn size={14} /> Login
              </Link>
              <Link to="/register" className="btn-primary-mm" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                <FiUserPlus size={14} /> Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="d-lg-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '1.5rem',
              cursor: 'pointer',
              marginLeft: '4px'
            }}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '72px',
          left: 0,
          right: 0,
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: 'var(--shadow-card)'
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--text-primary)',
                textDecoration: 'none'
              }}
            >
              {link.name}
            </Link>
          ))}
          {!isAuthenticated && (
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="btn-outline-mm" style={{ flex: 1 }}>
                Login
              </Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)} className="btn-primary-mm" style={{ flex: 1 }}>
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}