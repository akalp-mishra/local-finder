import React, { useState } from 'react';
import { storesAPI } from '../api/client';
import { useAuth } from '../hooks/useAuth';

export default function RetailersPage() {
  const { isAuthenticated, user } = useAuth();
  
  const [formData, setFormData] = useState({
    storeName: '',
    category: '',
    address: '',
    phone: '',
    hours: '',
    ownerName: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { alert('Please login to register a store.'); return; }

    try {
      setLoading(true);
      setError(null);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const storeData = {
            name: formData.storeName,
            category: formData.category,
            address: formData.address,
            latitude,
            longitude,
            hours: formData.hours || '9:00 AM - 9:00 PM',
            phone: formData.phone,
          };
          try {
            const token = localStorage.getItem('token');
            await storesAPI.registerStore(storeData, token);
            setFormSubmitted(true);
            setFormData({ storeName: '', category: '', address: '', phone: '', hours: '', ownerName: '' });
          } catch (err) { setError(err.message || 'Registration failed'); }
          finally { setLoading(false); }
        },
        () => { setError('Geolocation access required'); setLoading(false); }
      );
    } catch { setError('An error occurred'); setLoading(false); }
  };

  return (
    <div style={{ paddingTop: '68px' }}>
      <section className="retailers-section">
        <div className="retailers-inner">
          <div className="retail-grid">
            <div className="retail-txt">
              <div className="chip">For Store Owners</div>
              <h2>Get discovered by local customers</h2>
              <p>Local Finder connects you directly with customers in your neighborhood. No app downloads required. Just simple, direct connections.</p>
              <div className="retail-list">
                <div className="rli">
                  <div className="rli-dot">✓</div>
                  <div><strong>Direct Access</strong><p>Reach customers actively looking for your products.</p></div>
                </div>
                <div className="rli">
                  <div className="rli-dot">✓</div>
                  <div><strong>WhatsApp Integration</strong><p>Reply to queries instantly via WhatsApp or SMS.</p></div>
                </div>
                <div className="rli">
                  <div className="rli-dot">✓</div>
                  <div><strong>Zero Overhead</strong><p>No inventory management systems required.</p></div>
                </div>
              </div>
              <button className="join-p-btn" style={{ marginTop: '30px' }} onClick={() => document.getElementById('register-form').scrollIntoView({ behavior: 'smooth' })}>Register Store Now</button>
            </div>
            <div className="retail-vis">
              <div className="phone-wrap">
                <div className="phone-screen">
                  <div className="p-notif">
                    <div className="p-notif-hdr">🔔 <strong>LocalFinder</strong> · <i>Now</i></div>
                    <p>New Query: <strong>Casio Calculator</strong><br/>Reply YES or NO</p>
                  </div>
                  <div className="p-msg p-msg-in">YES ✓</div>
                  <div className="p-msg p-msg-out">✅ Customer notified! Heading over now.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="demo-section" id="register-form" style={{ background: 'var(--wheat)' }}>
        <div className="demo-inner">
          <div className="demo-hdr" style={{ textAlign: 'center', marginBottom: '50px' }}>
            <div className="chip" style={{ background: '#fff' }}>Join Local Finder</div>
            <h2>Register Your Business</h2>
          </div>

          <div className="modal-box" style={{ position: 'relative', margin: '0 auto', maxWidth: '700px', padding: '50px', boxShadow: '0 20px 40px rgba(44,24,16,.1)' }}>
            {formSubmitted ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🙏</div>
                <h3 style={{ fontSize: '2rem', marginBottom: '15px' }}>Application Received!</h3>
                <p style={{ color: 'var(--muted)', marginBottom: '30px' }}>Our team will verify your store within 24 hours. Check your WhatsApp for updates.</p>
                <button className="msubmit" onClick={() => setFormSubmitted(false)}>Register Another Store</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mform">
                <div className="profile-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
                  <div className="fgrp"><label>Store Name *</label><input type="text" name="storeName" value={formData.storeName} onChange={handleChange} required /></div>
                  <div className="fgrp"><label>Owner Name</label><input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} /></div>
                  <div className="fgrp"><label>Category *</label>
                    <select name="category" value={formData.category} onChange={handleChange} required style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1.5px solid rgba(44,24,16,.1)', background: '#fff', fontSize: '1rem' }}>
                      <option value="">Select...</option>
                      <option value="general">General Store</option>
                      <option value="pharmacy">Pharmacy</option>
                      <option value="electronics">Electronics</option>
                      <option value="clothing">Clothing</option>
                      <option value="stationery">Stationery</option>
                    </select>
                  </div>
                  <div className="fgrp"><label>WhatsApp Number *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} required /></div>
                  <div className="fgrp" style={{ gridColumn: 'span 2' }}><label>Store Address *</label><input type="text" name="address" value={formData.address} onChange={handleChange} required /></div>
                  <div className="fgrp" style={{ gridColumn: 'span 2' }}><label>Opening Hours</label><input type="text" name="hours" value={formData.hours} onChange={handleChange} placeholder="e.g. 9 AM - 9 PM" /></div>
                </div>
                <button type="submit" className="msubmit" disabled={loading}>
                  {loading ? 'Registering...' : 'Submit Application →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="join-section">
        <div className="join-inner">
          <h2>Grow your business today</h2>
          <p>Join over 5,000 retailers already using Local Finder to reach new customers.</p>
          <div className="join-btns">
            <button className="join-p-btn">Contact Sales</button>
            <button className="join-s-btn">FAQs</button>
          </div>
        </div>
      </section>
    </div>
  );
}
