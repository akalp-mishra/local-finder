import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'

const customerData = {
  searches: [
    { query: 'Casio FX-991ES Calculator', time: 'Today, 2:34 PM', result: 'found', stores: 3, icon: '📐' },
    { query: 'Basmati Rice 5kg', time: 'Today, 11:12 AM', result: 'found', stores: 2, icon: '🌾' },
    { query: 'Red Dupatta', time: 'Yesterday, 4:20 PM', result: 'found', stores: 1, icon: '🧣' },
    { query: 'Paracetamol 500mg', time: 'Yesterday, 9:05 AM', result: 'found', stores: 4, icon: '💊' },
    { query: 'Printer Ink Cartridge HP', time: '2 days ago', result: 'notfound', stores: 0, icon: '🖨️' },
    { query: 'Mustard Oil 1L', time: '3 days ago', result: 'found', stores: 2, icon: '🫙' },
    { query: 'Blue Ink Pen Pack', time: '4 days ago', result: 'found', stores: 5, icon: '✒️' },
    { query: 'Himalaya Face Wash', time: '5 days ago', result: 'notfound', stores: 0, icon: '🧴' },
  ],
  verifications: [
    { product: 'Dove Shampoo 650ml', brand: 'Dove', verdict: 'GENUINE', score: 92, time: 'Today, 3:10 PM' },
    { product: 'Himalaya Neem Face Wash', brand: 'Himalaya', verdict: 'GENUINE', score: 88, time: 'Yesterday, 6:45 PM' },
    { product: 'Generic Vitamin C 500mg', brand: 'Unknown', verdict: 'UNCERTAIN', score: 54, time: '2 days ago' },
    { product: 'Nike Sports Shoes', brand: 'Nike', verdict: 'FAKE', score: 18, time: '4 days ago' },
  ],
  savedStores: [
    { name: 'Ravi Stationery & Books', type: 'Stationery', dist: '1.2 km', phone: '+919876543210', icon: '📚' },
    { name: 'Sharma General Store', type: 'General', dist: '1.8 km', phone: '+918765432109', icon: '🏪' },
    { name: 'Mohan Medical Hall', type: 'Medical', dist: '2.1 km', phone: '+917654321098', icon: '💊' },
  ],
  activity: [4, 7, 2, 9, 5, 8, 3]
}

const retailerData = {
  inquiries: [
    { product: 'Casio FX-991ES Calculator', dist: '1.2 km', time: '2 min ago', status: 'pending', icon: '📐' },
    { product: 'Basmati Rice 5kg Daawat', dist: '0.8 km', time: '8 min ago', status: 'pending', icon: '🌾' },
    { product: 'Dove Shampoo 650ml', dist: '2.3 km', time: '15 min ago', status: 'pending', icon: '🧴' },
  ],
  history: [
    { product: 'Colgate Toothpaste 200g', time: 'Today, 1:15 PM', response: 'YES', customer: '0.9 km away', icon: '🪥' },
    { product: 'Paracetamol 500mg Strip', time: 'Today, 10:30 AM', response: 'NO', customer: '1.5 km away', icon: '💊' },
    { product: 'Aachar Mango 500g', time: 'Yesterday, 5:10 PM', response: 'YES', customer: '2.1 km away', icon: '🫙' },
    { product: 'Blue Pen Pack Cello', time: 'Yesterday, 2:45 PM', response: 'YES', customer: '0.7 km away', icon: '✒️' },
  ],
  activity: [3, 8, 5, 12, 7, 10, 6]
}

function MiniChart({ data }) {
  const max = Math.max(...data, 1)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return (
    <div>
      <div className="mini-chart">
        {data.map((v, i) => (
          <div className="chart-bar-wrap" key={i}>
            <div className="chart-bar" style={{ height: `${(v / max) * 70}px` }}></div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        {days.map((d, i) => <span key={i} className="chart-day">{d}</span>)}
      </div>
    </div>
  )
}

export const DashboardPage = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth()
  const isRetailer = user?.role === 'retailer'
  const [activePanel, setActivePanel] = useState(isRetailer ? 'rMyStore' : 'cOverview')
  const [inquiries, setInquiries] = useState(retailerData.inquiries)

  useEffect(() => {
    setActivePanel(isRetailer ? 'rMyStore' : 'cOverview')
  }, [isRetailer])

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  function showPanel(panel) { setActivePanel(panel) }

  function respondInquiry(idx, yes) {
    const updated = [...inquiries]
    updated[idx] = { ...updated[idx], status: yes ? 'yes' : 'no' }
    setInquiries(updated)
  }

  if (!isOpen) return null

  return (
    <div className="dash-overlay open" id="dashboard">
      {/* Top nav bar */}
      <div className="dash-nav">
        <div className="dash-logo">📍 Local<span>Finder</span></div>
        <div style={{ fontSize: '.85rem', color: 'var(--muted)' }}>My Dashboard</div>
        <button className="dash-close" onClick={onClose}>✕</button>
      </div>

      <div className="dash-body">
        {/* SIDEBAR */}
        <div className="dash-sidebar">
          <div className="dash-user-card">
            <div className="dash-avatar">{isRetailer ? '🏪' : '👤'}</div>
            <div className="dash-uname">{user?.name || 'User'}</div>
            <div className="dash-urole">{isRetailer ? 'Retailer' : 'Customer'}</div>
          </div>

          {/* Customer sidebar */}
          {!isRetailer && (
            <div>
              <div className="dash-nav-section">Overview</div>
              <button className={`dash-nav-item ${activePanel === 'cOverview' ? 'active' : ''}`} onClick={() => showPanel('cOverview')}>📊 Overview</button>
              <button className={`dash-nav-item ${activePanel === 'cHistory' ? 'active' : ''}`} onClick={() => showPanel('cHistory')}>🔍 Search History</button>
              <button className={`dash-nav-item ${activePanel === 'cVerify' ? 'active' : ''}`} onClick={() => showPanel('cVerify')}>🤖 Verify History</button>
              <div className="dash-nav-section">Account</div>
              <button className={`dash-nav-item ${activePanel === 'cProfile' ? 'active' : ''}`} onClick={() => showPanel('cProfile')}>👤 My Profile</button>
              <button className={`dash-nav-item ${activePanel === 'cSaved' ? 'active' : ''}`} onClick={() => showPanel('cSaved')}>❤️ Saved Stores</button>
            </div>
          )}

          {/* Retailer sidebar */}
          {isRetailer && (
            <div>
              <div className="dash-nav-section">Overview</div>
              <button className={`dash-nav-item ${activePanel === 'rOverview' ? 'active' : ''}`} onClick={() => showPanel('rOverview')}>📊 Overview</button>
              <button className={`dash-nav-item ${activePanel === 'rInquiries' ? 'active' : ''}`} onClick={() => showPanel('rInquiries')}>📬 Live Inquiries</button>
              <button className={`dash-nav-item ${activePanel === 'rHistory' ? 'active' : ''}`} onClick={() => showPanel('rHistory')}>📋 Response History</button>
              <div className="dash-nav-section">My Store</div>
              <button className={`dash-nav-item ${activePanel === 'rMyStore' ? 'active' : ''}`} onClick={() => showPanel('rMyStore')}>🏪 My Store</button>
              <button className={`dash-nav-item ${activePanel === 'rProducts' ? 'active' : ''}`} onClick={() => showPanel('rProducts')}>📦 My Products</button>
              <div className="dash-nav-section">Settings</div>
              <button className={`dash-nav-item ${activePanel === 'rProfile' ? 'active' : ''}`} onClick={() => showPanel('rProfile')}>⚙️ Store Settings</button>
              <button className={`dash-nav-item ${activePanel === 'rAnalytics' ? 'active' : ''}`} onClick={() => showPanel('rAnalytics')}>📈 Analytics</button>
            </div>
          )}

          <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid rgba(44,24,16,.07)' }}>
            <button className="dash-nav-item" style={{ color: '#e53e3e' }} onClick={() => { onClose(); logout(); }}>🚪 Log Out</button>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="dash-main">

          {/* ===== CUSTOMER PANELS ===== */}

          {activePanel === 'cOverview' && (
            <div className="dash-panel active">
              <div className="dash-section-title">Welcome back, {user?.name?.split(' ')[0] || 'there'} 👋</div>
              <div className="dash-stats">
                <div className="dstat-card"><div className="dstat-icon">🔍</div><div className="dstat-val">{customerData.searches.length}</div><div className="dstat-label">Searches made</div></div>
                <div className="dstat-card"><div className="dstat-icon">🏪</div><div className="dstat-val">7</div><div className="dstat-label">Stores visited</div></div>
                <div className="dstat-card"><div className="dstat-icon">✅</div><div className="dstat-val">{customerData.searches.filter(s => s.result === 'found').length}</div><div className="dstat-label">Products found</div></div>
                <div className="dstat-card"><div className="dstat-icon">🤖</div><div className="dstat-val">{customerData.verifications.length}</div><div className="dstat-label">Products verified</div></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid rgba(44,24,16,.07)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '16px', fontSize: '.95rem' }}>📅 Activity this week</div>
                  <MiniChart data={customerData.activity} />
                </div>
                <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid rgba(44,24,16,.07)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '16px', fontSize: '.95rem' }}>🕒 Recent Searches</div>
                  {customerData.searches.slice(0, 3).map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid rgba(44,24,16,.05)' }}>
                      <span style={{ fontSize: '1.1rem' }}>{s.icon}</span>
                      <div><div style={{ fontSize: '.85rem', fontWeight: 600, color: 'var(--soil)' }}>{s.query}</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>{s.time}</div></div>
                      <span className={`hist-badge ${s.result === 'found' ? 'badge-found' : 'badge-notfound'}`} style={{ marginLeft: 'auto' }}>{s.result === 'found' ? '✓ Found' : '✗ Not found'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activePanel === 'cHistory' && (
            <div className="dash-panel active">
              <div className="dash-section-title">🔍 Search History</div>
              <div className="history-list">
                {customerData.searches.map((s, i) => (
                  <div className="history-item" key={i}>
                    <div className="hist-icon">{s.icon}</div>
                    <div><div className="hist-query">{s.query}</div><div className="hist-meta">{s.time}{s.result === 'found' ? ` · ${s.stores} store${s.stores > 1 ? 's' : ''} found` : ''}</div></div>
                    <span className={`hist-badge ${s.result === 'found' ? 'badge-found' : 'badge-notfound'}`}>{s.result === 'found' ? '✓ Found' : '✗ Not found'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePanel === 'cVerify' && (
            <div className="dash-panel active">
              <div className="dash-section-title">🤖 Product Verification History</div>
              <div className="history-list">
                {customerData.verifications.map((v, i) => {
                  const cls = v.verdict === 'GENUINE' ? 'badge-found' : v.verdict === 'FAKE' ? 'badge-notfound' : 'badge-pending'
                  const icon = v.verdict === 'GENUINE' ? '✅' : v.verdict === 'FAKE' ? '❌' : '⚠️'
                  return (
                    <div className="history-item" key={i}>
                      <div className="hist-icon">{icon}</div>
                      <div><div className="hist-query">{v.product}</div><div className="hist-meta">{v.brand} · {v.time}</div></div>
                      <span className={`hist-badge ${cls}`}>{v.verdict} · {v.score}%</span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {activePanel === 'cProfile' && (
            <div className="dash-panel active">
              <div className="dash-section-title">👤 My Profile</div>
              <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', border: '1px solid rgba(44,24,16,.07)', maxWidth: '600px' }}>
                <div className="profile-grid">
                  <div className="profile-field"><label>First Name</label><input type="text" defaultValue={user?.name?.split(' ')[0] || ''} /></div>
                  <div className="profile-field"><label>Last Name</label><input type="text" defaultValue={user?.name?.split(' ')[1] || ''} /></div>
                  <div className="profile-field"><label>Email</label><input type="email" defaultValue={user?.email || ''} /></div>
                  <div className="profile-field"><label>Phone (WhatsApp)</label><input type="tel" defaultValue={user?.phone || ''} /></div>
                  <div className="profile-field"><label>City</label><input type="text" placeholder="Your city" /></div>
                  <div className="profile-field"><label>Language</label><select><option>English</option><option>Hindi</option><option>Telugu</option><option>Tamil</option><option>Marathi</option></select></div>
                </div>
                <button className="save-btn">Save Changes</button>
              </div>
            </div>
          )}

          {activePanel === 'cSaved' && (
            <div className="dash-panel active">
              <div className="dash-section-title">❤️ Saved Stores</div>
              <div className="history-list">
                {customerData.savedStores.map((s, i) => (
                  <div className="history-item" key={i}>
                    <div className="hist-icon">{s.icon}</div>
                    <div style={{ flex: 1 }}><div className="hist-query">{s.name}</div><div className="hist-meta">{s.type} · {s.dist} · {s.phone}</div></div>
                    <a href={`tel:${s.phone}`} style={{ marginLeft: 'auto', flexShrink: 0, background: 'var(--terra)', color: '#fff', textDecoration: 'none', borderRadius: '8px', padding: '8px 16px', fontSize: '.82rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>📞 Call</a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== RETAILER PANELS ===== */}

          {activePanel === 'rOverview' && (
            <div className="dash-panel active">
              <div className="dash-section-title">Store Dashboard 🏪</div>
              <div className="dash-stats">
                <div className="dstat-card"><div className="dstat-icon">📬</div><div className="dstat-val">{retailerData.inquiries.length + retailerData.history.length}</div><div className="dstat-label">Total inquiries</div></div>
                <div className="dstat-card"><div className="dstat-icon">✅</div><div className="dstat-val">{retailerData.history.filter(h => h.response === 'YES').length}</div><div className="dstat-label">YES responses</div></div>
                <div className="dstat-card"><div className="dstat-icon">👥</div><div className="dstat-val">{retailerData.history.filter(h => h.response === 'YES').length}</div><div className="dstat-label">Customers sent</div></div>
                <div className="dstat-card"><div className="dstat-icon">⭐</div><div className="dstat-val">4.8</div><div className="dstat-label">Store rating</div></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid rgba(44,24,16,.07)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '16px', fontSize: '.95rem' }}>📅 Inquiries this week</div>
                  <MiniChart data={retailerData.activity} />
                </div>
                <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid rgba(44,24,16,.07)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '16px', fontSize: '.95rem' }}>📬 Pending Inquiries</div>
                  {inquiries.filter(i => i.status === 'pending').slice(0, 3).map((inq, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 0', borderBottom: '1px solid rgba(44,24,16,.05)' }}>
                      <span style={{ fontSize: '1.1rem' }}>{inq.icon}</span>
                      <div style={{ flex: 1 }}><div style={{ fontSize: '.84rem', fontWeight: 600, color: 'var(--soil)' }}>{inq.product}</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>{inq.time} · {inq.dist}</div></div>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <button className="btn-yes" onClick={() => respondInquiry(idx, true)} style={{ padding: '5px 12px', fontSize: '.75rem' }}>YES</button>
                        <button className="btn-no" onClick={() => respondInquiry(idx, false)} style={{ padding: '5px 12px', fontSize: '.75rem' }}>NO</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activePanel === 'rInquiries' && (
            <div className="dash-panel active">
              <div className="dash-section-title">📬 Live Inquiries</div>
              <p style={{ color: 'var(--muted)', fontSize: '.85rem', marginBottom: '20px' }}>Customers nearby are asking if you carry these products. Respond quickly!</p>
              {inquiries.length === 0 ? (
                <div className="empty-state"><div className="empty-icon">📭</div><h4>No active inquiries</h4><p>New customer inquiries will appear here in real time.</p></div>
              ) : (
                inquiries.map((inq, idx) => (
                  <div className="inquiry-item" key={idx}>
                    <div className="hist-icon">{inq.icon}</div>
                    <div><div className="inq-product">{inq.product}</div><div className="inq-meta">{inq.time} · Customer {inq.dist}</div></div>
                    <div className="inq-response">
                      {inq.status === 'pending' ? (
                        <>
                          <button className="btn-yes" onClick={() => respondInquiry(idx, true)}>✓ YES</button>
                          <button className="btn-no" onClick={() => respondInquiry(idx, false)}>✗ NO</button>
                        </>
                      ) : (
                        <span className={inq.status === 'yes' ? 'responded-yes' : 'responded-no'}>{inq.status === 'yes' ? '✓ YES' : '✗ NO'}</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activePanel === 'rHistory' && (
            <div className="dash-panel active">
              <div className="dash-section-title">📋 Response History</div>
              <div className="history-list">
                {retailerData.history.map((h, i) => (
                  <div className="history-item" key={i}>
                    <div className="hist-icon">{h.icon}</div>
                    <div><div className="hist-query">{h.product}</div><div className="hist-meta">{h.time} · {h.customer}</div></div>
                    <span className={`hist-badge ${h.response === 'YES' ? 'badge-found' : 'badge-notfound'}`}>{h.response}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePanel === 'rMyStore' && (
            <div className="dash-panel active">
              <div className="dash-section-title">🏪 My Shop</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
                <div style={{ background: 'linear-gradient(135deg,var(--terra),var(--saffron))', borderRadius: '20px', padding: '28px', color: '#fff' }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>🏪</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '4px' }}>{user?.store_name || user?.name || 'My Store'}</div>
                  <div style={{ opacity: .8, fontSize: '.85rem' }}>General Store</div>
                  <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
                    <div style={{ background: 'rgba(255,255,255,.2)', borderRadius: '10px', padding: '10px 16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>0</div><div style={{ fontSize: '.7rem', opacity: .8 }}>Products</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,.2)', borderRadius: '10px', padding: '10px 16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{retailerData.inquiries.length}</div><div style={{ fontSize: '.7rem', opacity: .8 }}>Inquiries</div>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,.2)', borderRadius: '10px', padding: '10px 16px', textAlign: 'center' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>4.8⭐</div><div style={{ fontSize: '.7rem', opacity: .8 }}>Rating</div>
                    </div>
                  </div>
                </div>
                <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', border: '1px solid rgba(44,24,16,.07)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '16px', fontSize: '.95rem' }}>📍 Store Details</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[['📞', 'WhatsApp / Phone', user?.phone || '—'], ['📍', 'Address', user?.address || '—'], ['⏰', 'Hours', '9 AM – 9 PM'], ['✅', 'Status', 'Active & Visible']].map(([icon, label, val], i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '1rem', width: '20px' }}>{icon}</span>
                        <div><div style={{ fontSize: '.75rem', color: 'var(--muted)', fontWeight: 600 }}>{label}</div><div style={{ fontSize: '.88rem', color: 'var(--soil)', fontWeight: 600 }}>{val}</div></div>
                      </div>
                    ))}
                  </div>
                  <button className="save-btn" onClick={() => showPanel('rProfile')} style={{ marginTop: '16px', padding: '10px 20px', fontSize: '.82rem' }}>✏️ Edit Details</button>
                </div>
              </div>
              <div style={{ background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid rgba(44,24,16,.07)' }}>
                <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '14px', fontSize: '.95rem' }}>🕐 Recent Inquiries</div>
                {retailerData.inquiries.slice(0, 3).map((inq, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid rgba(44,24,16,.05)' }}>
                    <span style={{ fontSize: '1.1rem' }}>{inq.icon}</span>
                    <div style={{ flex: 1 }}><div style={{ fontSize: '.85rem', fontWeight: 600 }}>{inq.product}</div><div style={{ fontSize: '.73rem', color: 'var(--muted)' }}>{inq.time}</div></div>
                    <span className="badge-pending hist-badge">Pending</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activePanel === 'rProfile' && (
            <div className="dash-panel active">
              <div className="dash-section-title">🏪 Store Profile</div>
              <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', border: '1px solid rgba(44,24,16,.07)', maxWidth: '600px' }}>
                <div className="profile-grid">
                  <div className="profile-field" style={{ gridColumn: 'span 2' }}><label>Store Name</label><input type="text" defaultValue={user?.store_name || ''} /></div>
                  <div className="profile-field"><label>Owner Name</label><input type="text" defaultValue={user?.name || ''} /></div>
                  <div className="profile-field"><label>WhatsApp Number</label><input type="tel" defaultValue={user?.phone || ''} /></div>
                  <div className="profile-field"><label>Category</label><select><option>General / Kirana</option><option>Medical / Pharmacy</option><option>Stationery / Books</option><option>Electronics</option><option>Clothing</option><option>Hardware</option><option>Other</option></select></div>
                  <div className="profile-field"><label>Opening Hours</label><input type="text" placeholder="e.g. 9 AM - 9 PM" /></div>
                  <div className="profile-field" style={{ gridColumn: 'span 2' }}><label>Address</label><input type="text" defaultValue={user?.address || ''} /></div>
                </div>
                <button className="save-btn">Save Store Profile</button>
              </div>
            </div>
          )}

          {activePanel === 'rAnalytics' && (
            <div className="dash-panel active">
              <div className="dash-section-title">📈 Store Analytics</div>
              <div className="dash-stats" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
                <div className="dstat-card"><div className="dstat-icon">📊</div><div className="dstat-val">78%</div><div className="dstat-label">Response rate</div></div>
                <div className="dstat-card"><div className="dstat-icon">⚡</div><div className="dstat-val">3.2m</div><div className="dstat-label">Avg response time</div></div>
                <div className="dstat-card"><div className="dstat-icon">🔝</div><div className="dstat-val">Pens</div><div className="dstat-label">Most asked product</div></div>
              </div>
              <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid rgba(44,24,16,.07)', marginTop: '4px' }}>
                <div style={{ fontWeight: 700, color: 'var(--soil)', marginBottom: '20px', fontSize: '.95rem' }}>Monthly inquiry trend</div>
                <MiniChart data={[12, 19, 8, 24, 15, 22, 18]} />
              </div>
            </div>
          )}

          {activePanel === 'rProducts' && (
            <div className="dash-panel active">
              <div className="dash-section-title">📦 My Products</div>
              <div className="empty-state">
                <div className="empty-icon">📦</div>
                <h4>No products added yet</h4>
                <p>Add products to your catalogue so customers can find them faster.</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default DashboardPage
