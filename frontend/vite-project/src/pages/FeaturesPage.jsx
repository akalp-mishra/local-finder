import React from 'react';

export default function FeaturesPage() {
  const features = [
    { icon: '🔍', title: 'Smart Search', desc: 'Search any product name, brand, or type. Our AI understands local product variations.' },
    { icon: '✅', title: 'Verified Retailers', desc: 'Every store is verified and confirmed. See real-time availability from authentic sellers.' },
    { icon: '📱', title: 'Real-Time Updates', desc: 'Get instant notifications when stores respond to your product queries.' },
    { icon: '🗺️', title: 'Interactive Maps', desc: 'See store locations, distances, and directions all on one map.' },
    { icon: '💬', title: 'Direct Contact', desc: 'Call or message stores directly. No intermediaries, no markups.' },
    { icon: '⭐', title: 'Ratings & Reviews', desc: 'See customer reviews and ratings to choose the best store.' },
    { icon: '🤖', title: 'AI Authenticity Check', desc: 'Upload a product photo and our AI verifies if it\'s genuine.' },
    { icon: '🆓', title: 'Completely Free', desc: 'No subscription, no premium features. Free forever for customers.' }
  ];

  return (
    <div style={{ paddingTop: '68px' }}>
      <section className="features-section" style={{ background: 'var(--soil)', color: 'var(--wheat)', padding: '100px 20px' }}>
        <div className="features-inner" style={{ textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'var(--f-playfair)', fontSize: '3.5rem', marginBottom: '20px' }}>Everything you need to shop local</h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '800px', margin: '0 auto 40px' }}>
            Local Finder combines the best features to help you find products nearby, verify authenticity, and support local businesses.
          </p>
          <div className="foot-stats" style={{ margin: '0 auto', display: 'inline-flex', background: 'rgba(255,255,255,.05)', padding: '30px', borderRadius: '30px', gap: '50px' }}>
            <div className="fstat"><div className="fstat-n" style={{ color: 'var(--saffron)' }}>5K+</div><div className="fstat-l">Verified Stores</div></div>
            <div className="fstat"><div className="fstat-n" style={{ color: 'var(--saffron)' }}>50K+</div><div className="fstat-l">Active Users</div></div>
            <div className="fstat"><div className="fstat-n" style={{ color: 'var(--saffron)' }}>99.2%</div><div className="fstat-l">Authenticity Rate</div></div>
          </div>
        </div>
      </section>

      <section className="demo-section" id="all-features">
        <div className="demo-inner">
          <div className="demo-hdr" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="chip">Built for the way India shops</div>
            <h2 style={{ fontSize: '2.8rem', marginTop: '10px' }}>Powerful Features</h2>
          </div>

          <div className="stores-grid">
            {features.map((f, i) => (
              <div className="store-card" key={i} style={{ padding: '40px 30px', textAlign: 'left', animation: `cardIn .5s ${i * 0.1}s ease both` }}>
                <div className="store-avatar" style={{ fontSize: '3rem', width: '80px', height: '80px', marginBottom: '24px' }}>{f.icon}</div>
                <div className="store-name" style={{ fontSize: '1.5rem', marginBottom: '12px' }}>{f.title}</div>
                <div className="store-info" style={{ border: 'none', margin: 0, padding: 0 }}>
                  <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: '1.6' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="retailers-section">
        <div className="retailers-inner">
          <div className="retail-grid">
            <div className="retail-txt">
              <div className="chip">Quick & Simple</div>
              <h2>Find products in 3 steps</h2>
              <div className="retail-list">
                <div className="rli">
                  <div className="rli-dot" style={{ background: 'var(--terra)', color: '#fff', fontSize: '1.2rem' }}>1</div>
                  <div><strong>Type What You Want</strong><p>Enter any product name, brand, or item description.</p></div>
                </div>
                <div className="rli">
                  <div className="rli-dot" style={{ background: 'var(--terra)', color: '#fff', fontSize: '1.2rem' }}>2</div>
                  <div><strong>See Who Has It</strong><p>All nearby stores are pinged instantly. See which ones have your product.</p></div>
                </div>
                <div className="rli">
                  <div className="rli-dot" style={{ background: 'var(--terra)', color: '#fff', fontSize: '1.2rem' }}>3</div>
                  <div><strong>Buy Right Now</strong><p>Call the store or visit them directly. No delivery, no waiting.</p></div>
                </div>
              </div>
            </div>
            <div className="retail-vis">
              <div className="phone-wrap">
                <div className="phone-screen" style={{ background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '20px' }}>⚡</div>
                    <div style={{ fontWeight: 800, color: 'var(--soil)', fontSize: '1.5rem' }}>Hyperlocal Force</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="join-section">
        <div className="join-inner">
          <h2>Ready to change how you shop?</h2>
          <p>Join thousands of users finding verified products and authentic brands nearby.</p>
          <div className="join-btns">
            <button className="join-p-btn">Get Started Now</button>
            <button className="join-s-btn">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
}
