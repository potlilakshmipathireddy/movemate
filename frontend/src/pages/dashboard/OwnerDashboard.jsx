import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHome, FiPlus, FiSettings, FiUser, FiArrowRight } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { dashboardService } from '../../api/axiosConfig'

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  visible: (i = 0) => ({ 
    opacity: 1, 
    y: 0, 
    transition: { delay: i * 0.06, duration: 0.35, ease: 'easeOut' } 
  })
}

const ownerQuickActions = [
  { label: 'Add Property', icon: FiPlus, to: '/accommodation/add', desc: 'Publish a new real estate listing or room' },
  { label: 'Manage My Rooms', icon: FiHome, to: '/accommodation/my', desc: 'View and update your existing properties' },
  { label: 'Settings', icon: FiSettings, to: '/settings', desc: 'Manage your account preferences and security' },
  { label: 'My Profile', icon: FiUser, to: '/profile', desc: 'View and edit your personal information' }
]

export default function OwnerDashboard() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dashboardService.get()
      .then(res => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const initial = user?.name?.[0]?.toUpperCase() || 'O'

  const statsCards = [
    { icon: '🏠', label: 'My Listings', val: data?.totalAccommodations ?? '—' },
    { icon: '📊', label: 'Total Inquiries', val: data?.totalInquiries ?? '0' },
  ]

  return (
    <div style={{ paddingTop: 68, minHeight: '100vh', backgroundColor: '#fcfcfc', color: '#09090b', fontFamily: 'sans-serif' }}>
      <div className="container" style={{ maxWidth: 1200, paddingTop: 16, paddingBottom: 40, margin: '0 auto' }}>
        
        {/* Owner Welcome Banner */}
        <motion.div 
          variants={fadeUp} 
          initial="hidden" 
          animate="visible" 
          custom={0}
          style={{ 
            backgroundColor: '#ffffff',
            border: '1px solid #e4e4e7',
            borderRadius: 16,
            padding: '24px',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div 
              style={{ 
                width: 72, 
                height: 72, 
                fontSize: '1.8rem', 
                fontWeight: 700,
                backgroundColor: '#09090b', 
                color: '#ffffff', 
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                borderRadius: '50%' 
              }}
            >
              {initial}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500 }}>Owner Portal</span>
                <span 
                  style={{ 
                    fontSize: '0.65rem', 
                    backgroundColor: '#09090b', 
                    color: '#ffffff', 
                    padding: '2px 8px', 
                    borderRadius: 12, 
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}
                >
                  Host
                </span>
              </div>
              <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: '1.85rem', color: '#09090b', margin: 0 }}>
                {user?.name || 'Owner'} <span style={{ fontSize: '1.4rem' }}>👋</span>
              </h2>
              <p style={{ color: '#71717a', fontSize: '0.85rem', margin: '4px 0 0 0' }}>{user?.email}</p>
            </div>
          </div>

          <Link to="/profile" style={{ textDecoration: 'none' }}>
            <motion.div 
              whileHover={{ scale: 1.02, backgroundColor: '#09090b', color: '#ffffff' }} 
              whileTap={{ scale: 0.98 }}
              style={{ 
                backgroundColor: '#f4f4f5', 
                border: '1px solid #e4e4e7', 
                padding: '10px 18px', 
                borderRadius: 10, 
                color: '#09090b', 
                fontSize: '0.85rem', 
                fontWeight: 600, 
                display: 'flex', 
                alignItems: 'center', 
                gap: 8,
                transition: 'all 0.2s ease'
              }}
            >
              Manage Profile <FiArrowRight size={14} />
            </motion.div>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <div className="row g-4 mb-5" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 32 }}>
          {statsCards.map(({ icon, label, val }, i) => (
            <motion.div key={label} style={{ flex: '1 1 280px' }} variants={fadeUp} initial="hidden" animate="visible" custom={i * 0.08 + 1}>
              <div 
                style={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e4e4e7', 
                  borderRadius: 16, 
                  padding: '24px 20px', 
                  position: 'relative', 
                  overflow: 'hidden', 
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)' 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ fontSize: '1.8rem', filter: 'grayscale(100%)' }}>{icon}</div>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#09090b', boxShadow: '0 0 8px rgba(0, 0, 0, 0.2)' }} />
                </div>
                <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '2.2rem', fontWeight: 800, color: '#09090b', marginBottom: 4, letterSpacing: '-0.5px' }}>
                  {val}
                </div>
                <div style={{ color: '#71717a', fontSize: '0.85rem', fontWeight: 500 }}>{label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Action Grid */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2} style={{ marginBottom: 48 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.25rem', color: '#09090b', margin: 0 }}>
              Host Controls & Settings
            </h4>
            <span style={{ fontSize: '0.75rem', color: '#71717a' }}>Manage your property features</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            {ownerQuickActions.map(({ label, icon: Icon, to, desc }) => (
              <div key={to} style={{ flex: '1 1 45%' }}>
                <Link to={to} style={{ textDecoration: 'none' }}>
                  <motion.div 
                    whileHover={{ scale: 1.01, borderColor: '#a1a1aa', backgroundColor: '#fafafa' }} 
                    whileTap={{ scale: 0.98 }}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e4e4e7',
                      borderRadius: 16, 
                      padding: '24px',
                      display: 'flex', 
                      alignItems: 'flex-start', 
                      gap: 18,
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                      height: '100%',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div 
                      style={{ 
                        width: 50, 
                        height: 50, 
                        backgroundColor: '#f4f4f5', 
                        border: '1px solid #e4e4e7',
                        borderRadius: 12, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        flexShrink: 0 
                      }}
                    >
                      <Icon size={22} color="#09090b" />
                    </div>
                    <div>
                      <h5 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#09090b', marginTop: 0, marginBottom: 6 }}>
                        {label}
                      </h5>
                      <p style={{ color: '#71717a', fontSize: '0.85rem', margin: 0, lineHeight: 1.4 }}>
                        {desc}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  )
}