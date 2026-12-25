import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiSave, FiArrowLeft } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { authService } from '../../api/axiosConfig'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import { Spinner } from '../../components/common/Loaders'

export default function Profile() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  
  const [form, setForm] = useState({ 
    fullName: '', 
    email: '',
    age: '', 
    gender: '', 
    currentCity: '', 
    preferredCity: '', 
    foodPreference: '', 
    preferredLanguage: '', 
    budgetRange: '', 
    purposeOfStay: '', 
    profileImage: '',
    phone: '' 
  })
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [hasProfile, setHasProfile] = useState(false)

  useEffect(() => {
    Promise.all([
      authService.getBasicInfo().catch(() => null),
      authService.getProfile().catch(() => null)
    ])
      .then(([basicRes, profileRes]) => {
        const basicData = basicRes?.data || {}
        const profileData = profileRes?.data || {}

        if (profileRes?.data) {
          setProfile(profileRes.data)
          setHasProfile(true)
        }

        setForm(f => ({
          ...f,
          ...profileData,
          fullName: profileData.fullName || basicData.name || user?.name || '',
          email: basicData.email || user?.email || '',
          phone: basicData.mobileNumber || ''
        }))
      })
      .finally(() => setLoading(false))
  }, [user])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      let res;
      if (hasProfile) {
        res = await authService.updateProfile(form)
        toast.success('Profile updated!')
      } else {
        res = await authService.createProfile(form)
        toast.success('Profile created!')
        setHasProfile(true)
      }
      
      if (res?.data) {
        setProfile(res.data)
        setForm(f => ({
          ...f,
          ...res.data,
          fullName: res.data.fullName || f.fullName,
          email: f.email,
          phone: f.phone
        }))
      }
    } catch (err) {
      toast.error('Failed to save profile')
    } finally { 
      setSaving(false) 
    }
  }

  if (loading) {
    return (
      <div style={{ paddingTop: 150, minHeight: '100vh', background: 'var(--bg-main, #FAF9F6)', display: 'flex', justifyContent: 'center' }}>
        <Spinner size={40} color="#2563EB" />
      </div>
    )
  }

  const initial = form.fullName?.[0]?.toUpperCase() || user?.name?.[0]?.toUpperCase() || 'U'
  const completion = Object.values(form).filter(v => v && v.toString().length > 0).length
  const pct = Math.round((completion / Object.keys(form).length) * 100)

  return (
    <div style={{ paddingTop: 90, minHeight: '100vh', background: 'var(--bg-main, #FAF9F6)', color: '#111827' }}>
      <div className="container" style={{ maxWidth: 800, paddingTop: 30, paddingBottom: 60 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#6B7280', marginBottom: 6 }}>
              My Account
            </div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, color: '#111827', margin: 0 }}>
              My Profile
            </h2>
          </div>

          <div className="mm-card" style={{ padding: 32, marginBottom: 24, background: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: 16, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)' }}>
            {/* Header Avatar & Progress */}
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', marginBottom: 28, paddingBottom: 24, borderBottom: '1px solid #E5E7EB' }}>
              {form.profileImage
                ? <img src={form.profileImage} alt="Avatar" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid #BFDBFE' }} />
                : <div className="mm-avatar" style={{ width: 80, height: 80, fontSize: '2rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #2563EB, #7C3AED)', borderRadius: '50%', color: '#FFFFFF' }}>{initial}</div>
              }
              <div>
                <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: '#111827', marginBottom: 4 }}>{form.fullName || user?.name || 'User'}</h4>
                <p style={{ color: '#6B7280', fontSize: '0.85rem', margin: 0 }}>{form.email || user?.email}</p>
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#4B5563', marginBottom: 4 }}>Profile {pct}% complete</div>
                  <div style={{ width: 160, height: 6, background: '#E5E7EB', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, #2563EB, #7C3AED)', borderRadius: 3, transition: 'width 0.5s' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Account Details (Read Only) */}
                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Full Name (Account)</label>
                    <input className="mm-input" value={form.fullName || ''} readOnly style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #E5E7EB', backgroundColor: '#F3F4F6', color: '#6B7280', opacity: 0.8, cursor: 'not-allowed', fontSize: '0.9rem' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Email (Account)</label>
                    <input className="mm-input" value={form.email || ''} readOnly style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #E5E7EB', backgroundColor: '#F3F4F6', color: '#6B7280', opacity: 0.8, cursor: 'not-allowed', fontSize: '0.9rem' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Phone (Account)</label>
                    <input className="mm-input" value={form.phone || ''} readOnly style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #E5E7EB', backgroundColor: '#F3F4F6', color: '#6B7280', opacity: 0.8, cursor: 'not-allowed', fontSize: '0.9rem' }} />
                  </div>
                </div>

                {/* Editable Profile Information */}
                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Age</label>
                    <input type="number" className="mm-input" placeholder="Your age" value={form.age || ''} onChange={set('age')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Gender</label>
                    <input className="mm-input" placeholder="Gender" value={form.gender || ''} onChange={set('gender')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Current City</label>
                    <input className="mm-input" placeholder="Current city" value={form.currentCity || ''} onChange={set('currentCity')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Preferred City</label>
                    <input className="mm-input" placeholder="Preferred city" value={form.preferredCity || ''} onChange={set('preferredCity')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Food Preference</label>
                    <input className="mm-input" placeholder="e.g., Veg, Non-Veg" value={form.foodPreference || ''} onChange={set('foodPreference')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Preferred Language</label>
                    <input className="mm-input" placeholder="Preferred language" value={form.preferredLanguage || ''} onChange={set('preferredLanguage')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Budget Range</label>
                    <input className="mm-input" placeholder="Budget range" value={form.budgetRange || ''} onChange={set('budgetRange')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Purpose of Stay</label>
                    <input className="mm-input" placeholder="Purpose of stay" value={form.purposeOfStay || ''} onChange={set('purposeOfStay')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>

                <div className="col-12">
                  <div className="mm-form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#374151', marginBottom: 6 }}>Profile Image URL</label>
                    <input className="mm-input" placeholder="https://..." value={form.profileImage || ''} onChange={set('profileImage')} style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #D1D5DB', background: '#F9FAFB', color: '#111827', fontSize: '0.9rem', outline: 'none' }} />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: 28 }}>
                <button 
                  type="submit" 
                  disabled={saving} 
                  style={{ 
                    flex: 1, 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: 8, 
                    padding: '11px 20px', 
                    borderRadius: 8, 
                    background: '#111827', 
                    color: '#FFFFFF', 
                    fontWeight: 600, 
                    fontSize: '0.9rem',
                    border: 'none', 
                    cursor: saving ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {saving ? <Spinner size={18} color="#fff" /> : <><FiSave size={15} /> {hasProfile ? 'Update' : 'Create'} Profile</>}
                </button>
                <button 
                  type="button" 
                  onClick={() => navigate(-1)} 
                  style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: 6, 
                    padding: '11px 20px', 
                    background: '#F3F4F6', 
                    border: '1px solid #D1D5DB', 
                    color: '#374151', 
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    borderRadius: '8px', 
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <FiArrowLeft size={15} /> Back
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}