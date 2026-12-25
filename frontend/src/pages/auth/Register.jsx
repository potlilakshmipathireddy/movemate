import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff, FiUserPlus } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import { Spinner } from '../../components/common/Loaders'

const ROLES = ['ROLE_USER', 'ROLE_OWNER']

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', mobileNumber: '', roles: 'ROLE_USER' })
  const [showPass, setShowPass] = useState(false)
  const [showConfirmPass, setShowConfirmPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { register } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters'
    
    // Confirm password validation
    if (!form.confirmPassword) e.confirmPassword = 'Confirm password is required'
    else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match'

    if (!form.mobileNumber) e.mobileNumber = 'Mobile number is required'
    else if (!/^[6-9][0-9]{9}$/.test(form.mobileNumber)) e.mobileNumber = 'Invalid mobile number'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      // Exclude confirmPassword from the payload sent to the backend API
      const { confirmPassword, ...payload } = form
      await register(payload)
      toast.success('Registration successful! Please sign in.')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data || err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  return (
    <div style={{ minHeight: '100vh', background: 'var(--gradient-hero)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 20px 40px' }}>
      <div style={{ position: 'absolute', top: '15%', right: '15%', width: 300, height: 300, background: 'rgba(108,99,255,0.1)', borderRadius: '50%', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: 480, position: 'relative', zIndex: 1 }}>
        <div className="glass" style={{ borderRadius: 24, padding: '36px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16, textDecoration: 'none' }}>
              <div style={{ width: 40, height: 40, background: 'var(--gradient-primary)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#fff', fontFamily: 'Space Grotesk, sans-serif' }}>M</div>
              <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: '1.25rem', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>MOVEMATE</span>
            </Link>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 6, fontSize: '1.5rem', color: 'var(--text-primary)' }}>Create Account</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: 0 }}>Join MOVEMATE today</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Account Type Intent Selector moved to top */}
            <div className="mm-form-group" style={{ marginBottom: 20 }}>
              <label className="mm-label">Account Type</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {ROLES.map(r => (
                  <label key={r} style={{
                    flex: 1, padding: '10px 14px', border: `1.5px solid ${form.roles === r ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: 10, cursor: 'pointer', textAlign: 'center',
                    background: form.roles === r ? 'rgba(108,99,255,0.12)' : 'var(--surface)',
                    transition: 'var(--transition)', fontSize: '0.85rem', fontWeight: 600,
                    color: form.roles === r ? 'var(--primary)' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                  }}>
                    <input type="radio" style={{ display: 'none' }} value={r} checked={form.roles === r} onChange={set('roles')} />
                    {r === 'ROLE_USER' ? '👤 Tenant' : '🏠 Property Owner'}
                  </label>
                ))}
              </div>
            </div>

            <div className="mm-form-group">
              <label className="mm-label"><FiUser size={14} /> Full Name</label>
              <div className="mm-input-wrapper">
                <input className="mm-input" placeholder="Enter your full name" value={form.name} onChange={set('name')} />
              </div>
              {errors.name && <span className="mm-error">{errors.name}</span>}
            </div>

            <div className="mm-form-row">
              <div className="mm-form-group">
                <label className="mm-label"><FiMail size={14} /> Email</label>
                <div className="mm-input-wrapper">
                  <input type="email" className="mm-input" placeholder="your@email.com" value={form.email} onChange={set('email')} />
                </div>
                {errors.email && <span className="mm-error">{errors.email}</span>}
              </div>

              <div className="mm-form-group">
                <label className="mm-label"><FiPhone size={14} /> Mobile Number</label>
                <div className="mm-input-wrapper">
                  <input className="mm-input" placeholder="10-digit mobile" value={form.mobileNumber} onChange={set('mobileNumber')} maxLength={10} />
                </div>
                {errors.mobileNumber && <span className="mm-error">{errors.mobileNumber}</span>}
              </div>
            </div>

            <div className="mm-form-row">
              <div className="mm-form-group">
                <label className="mm-label"><FiLock size={14} /> Password</label>
                <div className="mm-input-wrapper">
                  <input
                    type={showPass ? 'text' : 'password'}
                    className="mm-input" placeholder="Min 6 characters"
                    value={form.password} onChange={set('password')}
                  />
                  <button type="button" className="mm-toggle-pass-btn" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
                {errors.password && <span className="mm-error">{errors.password}</span>}
              </div>

              <div className="mm-form-group">
                <label className="mm-label"><FiLock size={14} /> Confirm Password</label>
                <div className="mm-input-wrapper">
                  <input
                    type={showConfirmPass ? 'text' : 'password'}
                    className="mm-input" placeholder="Re-enter password"
                    value={form.confirmPassword} onChange={set('confirmPassword')}
                  />
                  <button type="button" className="mm-toggle-pass-btn" onClick={() => setShowConfirmPass(!showConfirmPass)}>
                    {showConfirmPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && <span className="mm-error">{errors.confirmPassword}</span>}
              </div>
            </div>

            <button type="submit" className="btn-primary-mm" style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', marginTop: 8 }} disabled={loading}>
              {loading ? <Spinner size={18} color="#fff" /> : <><FiUserPlus size={16} /> Create Account</>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, marginBottom: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}