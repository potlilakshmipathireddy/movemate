import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSearch, FiFilter, FiPlus, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { accommodationService } from '../../api/axiosConfig'
import AccommodationCard from '../../components/accommodation/AccommodationCard'
import { SkeletonGrid } from '../../components/common/Loaders'
import { useAuth } from '../../context/AuthContext'

const GENDERS = ['MALE', 'FEMALE', 'ANY']
const ROOM_TYPES = ['SINGLE', 'DOUBLE', 'TRIPLE', 'DORMITORY']
const AC_TYPES = ['AC', 'NON_AC']

export default function AccommodationList() {
  const [params] = useSearchParams()
  const { isAuthenticated, isOwner } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(params.get('search') || '')
  const [city, setCity] = useState(params.get('city') || '')
  const [area, setArea] = useState('')
  const [gender, setGender] = useState('')
  const [roomType, setRoomType] = useState('')
  const [acType, setAcType] = useState('')
  const [minRent, setMinRent] = useState('')
  const [maxRent, setMaxRent] = useState('')
  const [showFilter, setShowFilter] = useState(false)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(1)

  const load = async () => {
    setLoading(true)
    try {
      let data = []

      if (city && area) {
        const res = await accommodationService.searchByCityAndArea(city, area)
        data = res.data || []
      } else if (city) {
        const res = await accommodationService.getByCity(city)
        data = res.data || []
      } else {
        const paged = await accommodationService.getPaged(page, 12, 'createdAt', 'desc')
        data = paged.data?.content || []
        setTotalPages(paged.data?.totalPages || 1)
      }

      if (area && !city) data = data.filter(i => i.area?.toLowerCase().includes(area.toLowerCase()))
      if (gender) data = data.filter(i => i.gender === gender)
      if (roomType) data = data.filter(i => i.roomType === roomType)
      if (acType) data = data.filter(i => i.acType === acType)
      if (minRent) data = data.filter(i => i.rent >= Number(minRent))
      if (maxRent) data = data.filter(i => i.rent <= Number(maxRent))
      if (search) {
        data = data.filter(
          i => i.title?.toLowerCase().includes(search.toLowerCase()) || i.city?.toLowerCase().includes(search.toLowerCase())
        )
      }

      setItems(data)
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [city, area, gender, roomType, acType, minRent, maxRent, page])

  const handleSearch = (e) => { e.preventDefault(); load() }

  const clearFilters = () => { 
    setCity(''); setArea(''); setGender(''); setRoomType(''); setAcType(''); setMinRent(''); setMaxRent(''); setPage(0) 
  }

  const activeFilters = [city, area, gender, roomType, acType, (minRent || maxRent) ? `₹${minRent}-${maxRent}` : ''].filter(Boolean)

  return (
    <div style={{ paddingTop: 68, minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '20px 0 16px' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
              <div>
                <div className="section-eyebrow" style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>Housing</div>
                <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: 'var(--text-primary)', margin: 0 }}>
                  Find Accommodation
                </h2>
              </div>
              
              {isAuthenticated && isOwner && (
                <Link to="/accommodation/add" className="btn-primary-mm"><FiPlus size={16} /> Add Listing</Link>
              )}
            </div>

            {/* Bootstrap responsive search bar */}
            <form onSubmit={handleSearch} className="row g-2 align-items-center">
              <div className="col-12 col-md-5">
                <div style={{ position: 'relative', width: '100%' }}>
                  <FiSearch size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input className="mm-input" style={{ paddingLeft: 40 }} placeholder="Search by title, city..."
                    value={search} onChange={e => setSearch(e.target.value)} />
                </div>
              </div>
              <div className="col-6 col-md-2">
                <input className="mm-input" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
              </div>
              <div className="col-6 col-md-2">
                <input className="mm-input" placeholder="Area" value={area} onChange={e => setArea(e.target.value)} />
              </div>
              <div className="col-6 col-md-1 d-flex gap-2">
                <button type="submit" className="btn-primary-mm" style={{ width: '100%', padding: '10px 14px' }}><FiSearch size={15} /> Search</button>
              </div>
              <div className="col-6 col-md-2 d-flex gap-2">
                <button type="button" className="btn-outline-mm" style={{
                  width: '100%',
                  padding: '10px 14px',
                  background: showFilter ? '#121212' : '#FFFFFF',
                  color: showFilter ? '#FFFFFF' : '#121212',
                  borderColor: '#121212'
                }} onClick={() => setShowFilter(!showFilter)}>
                  <FiFilter size={15} /> Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
                </button>
              </div>
            </form>

            {/* Filter panel */}
            {showFilter && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                style={{ marginTop: 12, padding: 16, background: 'var(--surface)', borderRadius: 12, border: '1.5px solid var(--border)' }}>
                <div className="row g-3">
                  <div className="col-12 col-sm-6 col-md-3">
                    <label className="mm-label">Gender</label>
                    <select className="mm-input" value={gender} onChange={e => setGender(e.target.value)}>
                      <option value="">All</option>
                      {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="col-12 col-sm-6 col-md-3">
                    <label className="mm-label">Room Type</label>
                    <select className="mm-input" value={roomType} onChange={e => setRoomType(e.target.value)}>
                      <option value="">All</option>
                      {ROOM_TYPES.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div className="col-6 col-md-2">
                    <label className="mm-label">AC Type</label>
                    <select className="mm-input" value={acType} onChange={e => setAcType(e.target.value)}>
                      <option value="">All</option>
                      {AC_TYPES.map(a => <option key={a} value={a}>{a}</option>)}
                    </select>
                  </div>
                  <div className="col-6 col-md-2">
                    <label className="mm-label">Min Rent ₹</label>
                    <input type="number" className="mm-input" placeholder="0" value={minRent} onChange={e => setMinRent(e.target.value)} />
                  </div>
                  <div className="col-6 col-md-2">
                    <label className="mm-label">Max Rent ₹</label>
                    <input type="number" className="mm-input" placeholder="50000" value={maxRent} onChange={e => setMaxRent(e.target.value)} />
                  </div>
                </div>
                <button onClick={clearFilters} className="btn-outline-mm" style={{ marginTop: 12, padding: '6px 14px', fontSize: '0.8rem' }}>
                  <FiX size={14} /> Clear All Filters
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container" style={{ paddingTop: 20, paddingBottom: 40 }}>
        {loading ? <SkeletonGrid count={12} /> : items.length ? (
          <>
            <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: '0.85rem' }}>
              {items.length} accommodation{items.length !== 1 ? 's' : ''} found
            </p>
            <div className="row g-3">
              {items.map((item, i) => (
                <motion.div key={item.id} className="col-12 col-md-6 col-lg-4"
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <AccommodationCard item={item} />
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
                <button className="btn-outline-mm" onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>
                  <FiChevronLeft size={16} /> Prev
                </button>
                <span style={{ alignSelf: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Page {page + 1} of {totalPages}
                </span>
                <button className="btn-outline-mm" onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}>
                  Next <FiChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state" style={{ padding: '32px 16px', textAlign: 'center', background: 'var(--surface)', borderRadius: 16, border: '1.5px solid var(--border)', margin: '20px 0' }}>
            <div className="empty-icon" style={{ fontSize: '2.5rem', marginBottom: 8 }}>🏠</div>
            <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, margin: '0 0 4px', fontSize: '1.2rem', color: 'var(--text-primary)' }}>No accommodations found</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '0 0 16px' }}>Try adjusting your search criteria or filters.</p>
            <button onClick={clearFilters} className="btn-primary-mm">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  )
}