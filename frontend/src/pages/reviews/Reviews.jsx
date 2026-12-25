import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import { reviewService } from '../../api/axiosConfig'
import { useAuth } from '../../context/AuthContext'
import { toast } from 'react-toastify'
import { Spinner } from '../../components/common/Loaders'

const initialTestimonials = [
  { id: 'static-1', name: 'Priya Sharma', city: 'Bangalore', rating: 5, text: 'Found my perfect PG through MOVEMATE in just 2 days! The filters made it super easy to find exactly what I wanted.', avatar: 'P' },
  { id: 'static-2', name: 'Rahul Mehta', city: 'Mumbai', rating: 5, text: 'Connected with an amazing roommate who shares the same schedule and lifestyle. MOVEMATE\'s matching is spot on!', avatar: 'R' },
  { id: 'static-3', name: 'Anjali Singh', city: 'Delhi', rating: 4, text: 'The travel planner feature is incredible. It planned my entire Goa trip with itineraries and budget breakdown!', avatar: 'A' },
  { id: 'static-4', name: 'Karthik Nair', city: 'Chennai', rating: 5, text: 'The local guide feature helped me explore Hyderabad like a local. Worth every rupee!', avatar: 'K' },
  { id: 'static-5', name: 'Deepa Patel', city: 'Pune', rating: 5, text: 'As an owner, listing my property was straightforward and I got inquiries within hours. Great platform!', avatar: 'D' },
  { id: 'static-6', name: 'Vikram Rao', city: 'Hyderabad', rating: 4, text: 'Smooth experience from start to finish. The city explorer helped me find great restaurants in a new city.', avatar: 'V' },
]

function Stars({ count }) {
  const safeCount = Math.max(0, Math.min(5, Number(count) || 0))
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <FiStar 
          key={i} 
          size={14} 
          fill={i < safeCount ? '#FFC107' : 'none'} 
          color={i < safeCount ? '#FFC107' : 'var(--text-muted)'} 
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  const { isAuthenticated, user } = useAuth()
  const [reviewsList, setReviewsList] = useState(initialTestimonials)
  const [form, setForm] = useState({ bookingId: '', rating: 5, comment: '', targetId: '' })
  const [loading, setLoading] = useState(false)

  // Load any previously saved API/user reviews on mount
  useEffect(() => {
    const fetchExistingReviews = async () => {
      try {
        let res
        if (typeof reviewService?.getAll === 'function') {
          res = await reviewService.getAll()
        } else if (typeof reviewService?.get === 'function') {
          res = await reviewService.get('/reviews')
        }

        const data = res?.data?.content || res?.data
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map((rev, index) => ({
            id: rev.id || `api-${index}`,
            name: rev.userName || rev.name || rev.user?.name || 'Community Member',
            city: rev.city || (rev.targetId ? `Target #${rev.targetId}` : 'Verified User'),
            rating: rev.rating || 5,
            text: rev.comment || rev.text || 'No comment provided.',
            avatar: (rev.userName || rev.name || rev.user?.name || 'C').charAt(0).toUpperCase()
          }))
          // Prepend server reviews before static testimonials
          setReviewsList([...formatted, ...initialTestimonials])
        }
      } catch (err) {
        console.error('Could not fetch initial reviews:', err)
      }
    }

    fetchExistingReviews()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) return toast.error('Please login to submit a review')

    const bId = parseInt(form.bookingId, 10)
    const tId = parseInt(form.targetId, 10)

    if (isNaN(bId) || isNaN(tId)) {
      return toast.error('Please enter valid numeric IDs')
    }

    setLoading(true)

    // Original backend payload—no changes to breaking backend contract
    const payload = { 
      bookingId: bId, 
      rating: form.rating, 
      comment: form.comment, 
      targetId: tId 
    }

    try {
      const res = await reviewService.add(payload)
      toast.success('Review submitted!')

      // Construct immediate display card for the newly submitted review
      const authorName = user?.name || user?.username || 'You'
      const newReviewCard = {
        id: res?.data?.id || Date.now(),
        name: authorName,
        city: `Target #${tId}`,
        rating: form.rating,
        text: form.comment || 'No comment provided.',
        avatar: authorName.charAt(0).toUpperCase()
      }

      // Prepend to top of card list
      setReviewsList(prev => [newReviewCard, ...prev])
      setForm({ bookingId: '', rating: 5, comment: '', targetId: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || err.response?.data || 'Could not submit review')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ paddingTop: 68, minHeight: '100vh', background: 'var(--bg-main)' }}>
      {/* Hero */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px 0 20px', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
            <div className="section-eyebrow" style={{ justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700 }}>Community</div>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 900, fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', marginBottom: 6, color: 'var(--text-primary)' }}>
              What Movers Say
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 460, margin: '0 auto', fontSize: '0.9rem' }}>Real experiences from our community of smart movers.</p>
          </motion.div>
        </div>
      </div>

      {/* Dynamic Testimonials */}
      <section className="container" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <div className="container">
          <div className="row g-4">
            {reviewsList.map((t, i) => (
              <motion.div 
                key={t.id || `${t.name}-${i}`} 
                className="col-12 col-md-6 col-lg-4"
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: (i % 6) * 0.1 }}
              >
                <div className="mm-card" style={{ padding: 28, height: '100%' }}>
                  <div style={{ marginBottom: 16 }}><Stars count={t.rating} /></div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 20 }}>"{t.text}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="mm-avatar" style={{ width: 42, height: 42, fontSize: '1rem' }}>{t.avatar}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.city}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Review */}
      {isAuthenticated && (
        <section className="mm-section" style={{ background: 'var(--dark2)' }}>
          <div className="container" style={{ maxWidth: 600 }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Share Your Experience</div>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700 }}>Write a Review</h3>
            </div>
            <div className="mm-card" style={{ padding: 32 }}>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="mm-form-group">
                      <label className="mm-label">Booking ID</label>
                      <input type="number" className="mm-input" placeholder="Your booking ID" value={form.bookingId} onChange={e => setForm(f => ({ ...f, bookingId: e.target.value }))} required />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mm-form-group">
                      <label className="mm-label">Guide/Attraction ID</label>
                      <input type="number" className="mm-input" placeholder="Target ID" value={form.targetId} onChange={e => setForm(f => ({ ...f, targetId: e.target.value }))} required />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="mm-form-group">
                      <label className="mm-label">Rating</label>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {[1, 2, 3, 4, 5].map(n => (
                          <button key={n} type="button" onClick={() => setForm(f => ({ ...f, rating: n }))}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                            <FiStar size={28} fill={n <= form.rating ? '#FFC107' : 'none'} color={n <= form.rating ? '#FFC107' : 'var(--text-muted)'} />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="mm-form-group">
                      <label className="mm-label">Comment (optional)</label>
                      <textarea className="mm-input" rows={4} placeholder="Share your experience..." value={form.comment} onChange={e => setForm(f => ({ ...f, comment: e.target.value }))} style={{ resize: 'vertical' }} />
                    </div>
                  </div>
                </div>
                <button type="submit" className="btn-primary-mm" disabled={loading}>
                  {loading ? <Spinner size={18} color="#fff" /> : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}