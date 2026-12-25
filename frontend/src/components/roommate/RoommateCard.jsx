import { Link } from 'react-router-dom'
import { FiMapPin, FiBriefcase, FiDollarSign, FiPhone } from 'react-icons/fi'

const genderColor = { MALE: '#6C63FF', FEMALE: '#FF6584', ANY: '#43E97B' }

export default function RoommateCard({ item }) {
  if (!item) return null
  const {
    id, fullName, age, gender, occupation, city, area, budget,
    foodPreference, smoking, drinking, pets, cleanliness, profileImage,
    companyOrCollege
  } = item

  const initial = fullName?.[0]?.toUpperCase() || 'R'

  return (
    <Link to={`/roommates/${id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
      <div className="mm-card" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
          <div style={{ flexShrink: 0 }}>
            {profileImage ? (
              <img src={profileImage} alt={fullName}
                style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover', border: '2px solid #121212' }}
                onError={e => e.target.style.display='none'} />
            ) : (
              <div className="mm-avatar" style={{ width: 50, height: 50, fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF',
                background: '#121212', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                {initial}
              </div>
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h6 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: 4, fontSize: '0.95rem', color: '#121212' }}>{fullName}</h6>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="mm-badge" style={{ fontSize: '0.68rem', background: '#121212', color: '#FFFFFF', padding: '2px 8px', borderRadius: 12 }}>{age}y</span>
              <span className="mm-badge" style={{ fontSize: '0.68rem', background: '#FFFFFF', color: '#121212', border: '1px solid #121212', padding: '2px 8px', borderRadius: 12, fontWeight: 600 }}>{gender}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <FiBriefcase size={13} style={{ flexShrink: 0 }} />
            <span>{occupation}{companyOrCollege ? ` · ${companyOrCollege}` : ''}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <FiMapPin size={13} style={{ flexShrink: 0 }} />
            <span>{area}, {city}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: '#121212', fontWeight: 700 }}>
            <FiDollarSign size={13} style={{ flexShrink: 0 }} />
            <span>Budget: ₹{budget?.toLocaleString()}/mo</span>
          </div>
        </div>

        <div style={{ marginTop: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {foodPreference && <span className="mm-badge" style={{ fontSize: '0.68rem', background: '#F4F4F5', color: '#121212', border: '1px solid #E4E4E7', padding: '2px 8px', borderRadius: 10 }}>{foodPreference}</span>}
          {smoking && <span className="mm-badge" style={{ fontSize: '0.68rem', background: '#F4F4F5', color: '#121212', border: '1px solid #E4E4E7', padding: '2px 8px', borderRadius: 10 }}>Smoker</span>}
          {drinking && <span className="mm-badge" style={{ fontSize: '0.68rem', background: '#F4F4F5', color: '#121212', border: '1px solid #E4E4E7', padding: '2px 8px', borderRadius: 10 }}>Drinker</span>}
          {pets && <span className="mm-badge" style={{ fontSize: '0.68rem', background: '#F4F4F5', color: '#121212', border: '1px solid #E4E4E7', padding: '2px 8px', borderRadius: 10 }}>🐾 Pets</span>}
        </div>

        <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cleanliness}</span>
          <span className="btn-outline-mm" style={{ padding: '4px 12px', fontSize: '0.78rem', background: '#121212', color: '#FFFFFF', border: '1px solid #121212' }}>
            <FiPhone size={12} /> View
          </span>
        </div>
      </div>
    </Link>
  )
}
