import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  FiGrid, FiMapPin, FiUsers, FiNavigation, FiCompass,
  FiMap, FiStar, FiBookmark, FiSettings, FiUser, FiLogOut, FiPlusCircle, FiX
} from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import './Sidebar.css'

const baseSidebarLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/accommodation', label: 'Accommodation', icon: FiMapPin },
  { to: '/roommates', label: 'Roommates', icon: FiUsers },
  { to: '/travel', label: 'Travel Planner', icon: FiNavigation },
  { to: '/explore', label: 'Explore City', icon: FiCompass },
  { to: '/guides', label: 'Local Guides', icon: FiMap },
  { to: '/reviews', label: 'Reviews', icon: FiStar },
  { to: '/saved', label: 'Saved Places', icon: FiBookmark },
  { to: '/settings', label: 'Settings', icon: FiSettings },
]

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  // Check if user is an owner
  const isOwner = 
    user?.roles === 'ROLE_OWNER' || 
    user?.role === 'ROLE_OWNER' || 
    (Array.isArray(user?.roles) && user.roles.includes('ROLE_OWNER')) ||
    (Array.isArray(user?.authorities) && user.authorities.some(a => a.authority === 'ROLE_OWNER'))

  const sidebarLinks = [
    ...baseSidebarLinks,
    ...(isOwner
      ? [{ to: '/accommodation/add', label: 'Add Accommodation', icon: FiPlusCircle }]
      : [])
  ]

  const handleLogout = async () => {
    if (onClose) onClose()
    await logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const handleNavClick = () => {
    if (onClose) onClose()
  }

  return (
    <aside className={`mm-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-logo-group">
          <span className="brand-badge">M</span>
          <span className="brand-name">MOVEMATE</span>
        </div>
        {/* Mobile Close Button */}
        <button 
          type="button" 
          className="sidebar-close-btn" 
          onClick={onClose} 
          aria-label="Close sidebar"
        >
          <FiX size={20} />
        </button>
      </div>

      <div className="sidebar-scrollable-content">
        <div className="sidebar-menu">
          <div className="menu-category">MAIN MENU</div>
          {sidebarLinks.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to
            return (
              <Link
                key={to}
                to={to}
                onClick={handleNavClick}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} className="link-icon" />
                <span>{label}</span>
              </Link>
            )
          })}
        </div>

        <div className="sidebar-footer">
          <Link to="/profile" onClick={handleNavClick} className="sidebar-link">
            <FiUser size={18} className="link-icon" />
            <span>Profile</span>
          </Link>
          <button type="button" onClick={handleLogout} className="sidebar-link logout-btn">
            <FiLogOut size={18} className="link-icon" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  )
}