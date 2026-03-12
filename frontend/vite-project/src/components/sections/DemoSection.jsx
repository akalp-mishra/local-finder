export default function DemoSection() {
  return (
    <section className="demo-section" id="stores">
      <div className="demo-inner">
        <div style={{ marginBottom: '32px' }}>
          <div className="section-label">Sample Results</div>
          <div className="section-title" style={{ marginBottom: 0 }}>Stores that have your product</div>
        </div>
        <div className="search-result-bar">
          <span>🔍</span>
          <span className="result-query">Casio FX-991ES Calculator</span>
          <span className="result-meta">· within 3 km · <span id="resultCity">near you</span></span>
          <div className="result-count">3 stores found</div>
        </div>
        <div className="stores-grid">
          <div className="store-card" style={{ animation: 'cardIn .5s ease both' }}>
            <div className="store-header">
              <div className="store-avatar">📚</div>
              <div className="avail-badge">✓ Available</div>
            </div>
            <div className="store-name">Ravi Stationery &amp; Books</div>
            <div className="store-type">Stationery • General Store</div>
            <div className="store-info">
              <div className="info-row">📍 <strong>1.2 km</strong> — Near Old Bus Stand</div>
              <div className="info-row">📞 <strong>+91 98765 43210</strong></div>
              <div className="info-row">⏰ Open till <strong>9:30 PM</strong></div>
            </div>
            <div className="store-actions">
              <a href="tel:+919876543210" className="btn-call" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>📞 Call Now</a>
              <button className="btn-mapbtn">🗺️ Map</button>
            </div>
          </div>
          
          <div className="store-card" style={{ animation: 'cardIn .5s .1s ease both' }}>
            <div className="store-header">
              <div className="store-avatar">🏪</div>
              <div className="avail-badge">✓ Available</div>
            </div>
            <div className="store-name">Sharma General Store</div>
            <div className="store-type">General • Electronics</div>
            <div className="store-info">
              <div className="info-row">📍 <strong>1.8 km</strong> — Main Market, Block C</div>
              <div className="info-row">📞 <strong>+91 87654 32109</strong></div>
              <div className="info-row">⏰ Open till <strong>8:00 PM</strong></div>
            </div>
            <div className="store-actions">
              <a href="tel:+918765432109" className="btn-call" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>📞 Call Now</a>
              <button className="btn-mapbtn">🗺️ Map</button>
            </div>
          </div>
          
          <div className="store-card" style={{ animation: 'cardIn .5s .2s ease both' }}>
            <div className="store-header">
              <div className="store-avatar">🔧</div>
              <div className="avail-badge">✓ Available</div>
            </div>
            <div className="store-name">Gupta Electronics Corner</div>
            <div className="store-type">Electronics • Stationery</div>
            <div className="store-info">
              <div className="info-row">📍 <strong>2.6 km</strong> — Sector 16 Market</div>
              <div className="info-row">📞 <strong>+91 76543 21098</strong></div>
              <div className="info-row">⏰ Open till <strong>10:00 PM</strong></div>
            </div>
            <div className="store-actions">
              <a href="tel:+917654321098" className="btn-call" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>📞 Call Now</a>
              <button className="btn-mapbtn">🗺️ Map</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
