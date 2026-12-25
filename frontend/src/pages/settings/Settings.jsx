import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiLock, FiLogOut, FiBell, FiShield, FiGlobe, FiEye, FiEyeOff } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { authService } from '../../api/axiosConfig'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { Spinner } from '../../components/common/Loaders'

export default function Settings() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('security')
  const [passForm, setPassForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' })
  const [showPass, setShowPass] = useState({})
  const [passLoading, setPassLoading] = useState(false)

  const handleLogout = async () => {
    await logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (passForm.newPassword !== passForm.confirmPassword) return toast.error('Passwords do not match')
    if (passForm.newPassword.length < 6) return toast.error('Password must be at least 6 characters')
    setPassLoading(true)
    try {
      await authService.changePassword({ username: user?.email, oldPassword: passForm.oldPassword, newPassword: passForm.newPassword })
      toast.success('Password changed successfully!')
      setPassForm({ oldPassword: '', newPassword: '', confirmPassword: '' })
    } catch { toast.error('Failed to change password. Check your current password.') }
    finally { setPassLoading(false) }
  }

  const sections = [
    { id: 'security', label: 'Security', icon: FiShield },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
    { id: 'privacy', label: 'Privacy', icon: FiLock },
    { id: 'language', label: 'Language', icon: FiGlobe },
  ]

  const ToggleRow = ({ label, desc, defaultOn = false }) => {
    const [on, setOn] = useState(defaultOn)
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #E5E7EB' }}>
        <div>
          <div style={{ fontWeight: 600, color: '#111827', marginBottom: 2 }}>{label}</div>
          {desc && <div style={{ fontSize: '0.8rem', color: '#6B7280' }}>{desc}</div>}
        </div>
        <div onClick={() => setOn(!on)} style={{ width: 48, height: 26, background: on ? '#2563EB' : '#E5E7EB', borderRadius: 13, position: 'relative', cursor: 'pointer', transition: 'all 0.2s ease', flexShrink: 0 }}>
          <div style={{ position: 'absolute', top: 3, left: on ? 25 : 3, width: 20, height: 20, borderRadius: '50%', background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'all 0.2s ease' }} />
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: 90, minHeight: '100vh', background: 'var(--bg-main, #FAF9F6)', color: '#111827' }}>
      <div className="container" style={{ paddingTop: 30, paddingBottom: 60 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#6B7280', marginBottom: 6 }}>
              Preferences
            </div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, color: '#111827', margin: 0 }}>
              Settings
            </h2>
          </div>
        </motion.div>

        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-lg-3">
            <div className="mm-card" style={{ padding: 12, background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
              {sections.map(({ id, label, icon: Icon }) => (
                <button key={id} onClick={() => setActiveSection(id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12, width: '100%',
                    padding: '12px 16px', borderRadius: 8, border: 'none', cursor: 'pointer',
                    background: activeSection === id ? '#EFF6FF' : 'transparent',
                    color: activeSection === id ? '#2563EB' : '#4B5563',
                    fontFamily: 'inherit', fontWeight: activeSection === id ? 700 : 500, fontSize: '0.88rem',
                    transition: 'all 0.2s ease', marginBottom: 2,
                  }}>
                  <Icon size={16} /> {label}
                </button>
              ))}
              <hr style={{ margin: '12px 0', borderColor: '#E5E7EB', opacity: 0.7 }} />
              <button onClick={handleLogout}
                style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', background: 'transparent', color: '#DC2626', fontFamily: 'inherit', fontWeight: 600, fontSize: '0.88rem' }}>
                <FiLogOut size={16} /> Logout
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            {activeSection === 'security' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mm-card" style={{ padding: 32, background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: '#111827', marginBottom: 24 }}>Change Password</h4>
                <form onSubmit={handleChangePassword}>
                  {[
                    { field: 'oldPassword', label: 'Current Password', placeholder: 'Your current password' },
                    { field: 'newPassword', label: 'New Password', placeholder: 'Min 6 characters' },
                    { field: 'confirmPassword', label: 'Confirm New Password', placeholder: 'Repeat new password' },
                  ].map(({ field, label, placeholder }) => (
                    <div key={field} style={{ marginBottom: 16 }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type={showPass[field] ? 'text' : 'password'}
                          placeholder={placeholder}
                          value={passForm[field]}
                          onChange={e => setPassForm(f => ({ ...f, [field]: e.target.value }))}
                          style={{
                            width: '100%', padding: '10px 44px 10px 14px', borderRadius: 8, border: '1px solid #D1D5DB',
                            background: '#F9FAFB', color: '#111827', outline: 'none', fontSize: '0.9rem'
                          }}
                        />
                        <button type="button" onClick={() => setShowPass(s => ({ ...s, [field]: !s[field] }))}
                          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#6B7280', cursor: 'pointer' }}>
                          {showPass[field] ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button type="submit" disabled={passLoading} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 8, background: '#111827', color: '#FFFFFF', fontWeight: 600, border: 'none', cursor: 'pointer', marginTop: 8 }}>
                    {passLoading ? <Spinner size={18} color="#fff" /> : <><FiLock size={15} /> Update Password</>}
                  </button>
                </form>
              </motion.div>
            )}

            {activeSection === 'notifications' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mm-card" style={{ padding: 32, background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: '#111827', marginBottom: 24 }}>Notification Preferences</h4>
                <ToggleRow label="New Matches" desc="Get notified about new roommate matches" defaultOn={true} />
                <ToggleRow label="New Listings" desc="Alerts for new accommodations in your area" defaultOn={true} />
                <ToggleRow label="Booking Updates" desc="Status changes for your bookings" defaultOn={true} />
                <ToggleRow label="Review Reminders" desc="Reminders to rate your experiences" />
                <ToggleRow label="Newsletter" desc="Monthly newsletter with tips and updates" />
                <button style={{ marginTop: 24, padding: '10px 20px', borderRadius: 8, background: '#111827', color: '#FFFFFF', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Save Preferences</button>
              </motion.div>
            )}

            {activeSection === 'privacy' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mm-card" style={{ padding: 32, background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: '#111827', marginBottom: 24 }}>Privacy Settings</h4>
                <ToggleRow label="Public Profile" desc="Allow others to find your profile" defaultOn={true} />
                <ToggleRow label="Show Phone Number" desc="Display phone to verified users" />
                <ToggleRow label="Show Email" desc="Display email in your profile" />
                <ToggleRow label="Data Analytics" desc="Help us improve with usage analytics" defaultOn={true} />
                <button style={{ marginTop: 24, padding: '10px 20px', borderRadius: 8, background: '#111827', color: '#FFFFFF', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Save Settings</button>
              </motion.div>
            )}

            {activeSection === 'language' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="mm-card" style={{ padding: 32, background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}>
                <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: '#111827', marginBottom: 24 }}>Language & Region</h4>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Display Language</label>
                  <select style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem' }}>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Tamil</option>
                    <option>Telugu</option>
                    <option>Kannada</option>
                    <option>Marathi</option>
                    <option>Bengali</option>
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Currency</label>
                  <select style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem' }}>
                    <option value="INR">Indian Rupee (₹)</option>
                    <option value="USD">US Dollar ($)</option>
                  </select>
                </div>
                <button style={{ padding: '10px 20px', borderRadius: 8, background: '#111827', color: '#FFFFFF', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Save</button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}