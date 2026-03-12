import { useState } from 'react';

export default function JoinSection() {
  const [formState, setFormState] = useState('form'); // 'form' or 'success'
  const [formData, setFormData] = useState({
    storeName: '',
    ownerName: '',
    phone: '',
    category: '',
    address: '',
    hours: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const submitStore = (e) => {
    if (e) e.preventDefault();
    setFormState('success');
  };

  const resetJoinForm = () => {
    setFormState('form');
    setFormData({ storeName: '', ownerName: '', phone: '', category: '', address: '', hours: '' });
  };

  const goToRetailerSetup = () => {
    // Navigate to dashboard or setup page
    window.location.hash = '#dashboard'; // Example
  };

  return (
    <section className="join-section" id="join">
      <div className="section-label">Get Started</div>
      <div className="section-title">Your store, discovered.</div>
      <p>Thousands of customers nearby are already searching. Be the store they find.</p>
      <div className="benefits-row">
        <div className="benefit">
          <div className="benefit-icon">📍</div>
          <h4>Get on the Map</h4>
          <p>A quick one-time registration puts your store in front of local customers searching right now.</p>
        </div>
        <div className="benefit">
          <div className="benefit-icon">💬</div>
          <h4>Reply When Asked</h4>
          <p>We only message you when a nearby customer is looking for something you might carry.</p>
        </div>
        <div className="benefit">
          <div className="benefit-icon">📈</div>
          <h4>Win More Footfall</h4>
          <p>Every YES brings a ready-to-buy customer to your door. No middleman, no commission.</p>
        </div>
        <div className="benefit">
          <div className="benefit-icon">♥</div>
          <h4>Stay Independent</h4>
          <p>No inventory lists, no app, no subscription. Just your phone and your products.</p>
        </div>
      </div>
      <div className="join-form-wrap">
        {formState === 'form' ? (
          <div id="joinFormState">
            <h3>Register Your Store</h3>
            <form className="jform" onSubmit={submitStore}>
              <div className="jfield"><label>Store Name *</label><input type="text" name="storeName" value={formData.storeName} onChange={handleChange} placeholder="e.g. Sharma General Store" required /></div>
              <div className="jfield"><label>Owner / Contact Name *</label><input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} placeholder="e.g. Ramesh Sharma" required /></div>
              <div className="jfield"><label>WhatsApp Number *</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" required /></div>
              <div className="jfield">
                <label>Store Category *</label>
                <select name="category" value={formData.category} onChange={handleChange} required>
                  <option value="">Select category…</option>
                  <option>General / Kirana</option>
                  <option>Medical / Pharmacy</option>
                  <option>Stationery / Books</option>
                  <option>Electronics</option>
                  <option>Clothing / Textiles</option>
                  <option>Hardware</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="jfield"><label>Store Address / Area *</label><input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="e.g. Main Market, Sector 15, Gurugram" required /></div>
              <div className="jfield"><label>Opening Hours</label><input type="text" name="hours" value={formData.hours} onChange={handleChange} placeholder="e.g. 9 AM – 9 PM, Mon–Sat" /></div>
              <button type="submit" className="jbtn">Submit Registration →</button>
              <p style={{ fontSize: '.75rem', color: 'rgba(245,230,200,.4)', textAlign: 'center', marginTop: '8px' }}>Free forever · No credit card · No app required</p>
            </form>
          </div>
        ) : (
          <div id="joinSuccessState" style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>🙏</div>
            <h3 style={{ color: 'var(--wheat)', marginBottom: '12px', fontFamily: "'Playfair Display',serif", fontSize: '1.5rem' }}>Registration Received!</h3>
            <div style={{ background: 'rgba(107,143,113,.15)', border: '1px solid rgba(107,143,113,.3)', borderRadius: '16px', padding: '20px', marginBottom: '20px', textAlign: 'left' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: '14px' }}>
                <span style={{ fontSize: '1.3rem' }}>📋</span>
                <div><div style={{ fontWeight: 700, color: 'var(--wheat)', fontSize: '.92rem' }}>What happens now?</div><div style={{ color: 'rgba(245,230,200,.6)', fontSize: '.82rem', marginTop: '3px' }}>Our team will review your details</div></div>
              </div>
              <div className="timeline-step"><span className="tstep-dot done">✓</span><div><strong>Registration submitted</strong><div className="tstep-sub">Your details are with our team</div></div></div>
              <div className="timeline-step"><span className="tstep-dot pending">⏳</span><div><strong>Verification call</strong><div className="tstep-sub">We'll WhatsApp you within 24 hours to confirm your store</div></div></div>
              <div className="timeline-step"><span className="tstep-dot upcoming">○</span><div><strong>Store goes live</strong><div className="tstep-sub">Once verified, customers in your area can find you</div></div></div>
              <div className="timeline-step" style={{ marginBottom: 0 }}><span className="tstep-dot upcoming">○</span><div><strong>First inquiry arrives</strong><div className="tstep-sub">You'll get a WhatsApp message when a customer is searching nearby</div></div></div>
            </div>
            <div style={{ background: 'rgba(255,255,255,.05)', borderRadius: '12px', padding: '14px 18px', textAlign: 'left', marginBottom: '20px' }}>
              <div style={{ fontSize: '.78rem', color: 'rgba(245,230,200,.5)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: '6px' }}>Store registered</div>
              <div style={{ fontWeight: 700, color: 'var(--wheat)', fontSize: '.95rem' }} id="successStoreName">{formData.storeName || '—'}</div>
              <div style={{ fontSize: '.8rem', color: 'rgba(245,230,200,.5)', marginTop: '3px' }} id="successStoreDetails">{formData.category || '—'} · {formData.address || '—'}</div>
            </div>
            <div style={{ background: 'rgba(196,98,45,.15)', border: '1px solid rgba(196,98,45,.3)', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '8px' }}>🏪</div>
              <div style={{ fontWeight: 700, color: 'var(--wheat)', fontSize: '.95rem', marginBottom: '6px' }}>Manage your store while you wait</div>
              <div style={{ fontSize: '.82rem', color: 'rgba(245,230,200,.55)', marginBottom: '16px', lineHeight: 1.5 }}>Create your free account now to add inventory, see inquiries, and set up your shop profile — ready for when we verify you.</div>
              <button onClick={goToRetailerSetup} style={{ width: '100%', background: 'var(--terra)', color: '#fff', border: 'none', borderRadius: '12px', padding: '14px', fontFamily: "'DM Sans',sans-serif", fontSize: '.95rem', fontWeight: 700, cursor: 'pointer', transition: 'background .2s' }}>
                🚀 Set Up My Account & Dashboard →
              </button>
            </div>
            <p style={{ fontSize: '.78rem', color: 'rgba(245,230,200,.35)', lineHeight: 1.6 }}>Questions? WhatsApp us at <strong style={{ color: 'var(--saffron)' }}>+91 80000 00000</strong></p>
            <button onClick={resetJoinForm} style={{ marginTop: '10px', background: 'transparent', border: '1px solid rgba(245,230,200,.15)', color: 'rgba(245,230,200,.4)', borderRadius: '100px', padding: '7px 18px', fontFamily: "'DM Sans',sans-serif", fontSize: '.78rem', cursor: 'pointer' }}>Register a different store</button>
          </div>
        )}
      </div>
    </section>
  );
}
