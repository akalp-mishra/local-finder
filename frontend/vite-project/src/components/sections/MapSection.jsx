export default function MapSection() {
  return (
    <section className="map-section">
      <div className="map-wrap">
        <div className="section-label" style={{ textAlign: 'center' }}>Live Search Radius</div>
        <div className="section-title" style={{ margin: '0 auto 12px', textAlign: 'center' }}>Your neighbourhood, mapped</div>
        <p style={{ color: 'var(--muted)', marginBottom: 0, textAlign: 'center' }}>Stores within your radius get pinged simultaneously. Green pins have it. Grey pins don't.</p>
        <div className="map-container">
          <div className="map-grid"></div>
          <div className="map-road-h" style={{ top: '35%' }}></div>
          <div className="map-road-h" style={{ top: '65%' }}></div>
          <div className="map-road-v" style={{ left: '30%' }}></div>
          <div className="map-road-v" style={{ left: '65%' }}></div>
          <div className="map-radius" style={{ width: '280px', height: '280px', left: '50%', top: '50%' }}></div>
          
          <div className="map-pin pin-user" style={{ left: '50%', top: '50%', zIndex: 10 }}>
            <div className="pin-dot"><span>🏠</span></div>
            <div className="pin-label">You are here</div>
          </div>
          <div className="map-pin pin-yes" style={{ left: '34%', top: '38%' }}>
            <div className="pin-dot"><span>🛒</span></div>
            <div className="pin-label">✓ Sharma General</div>
          </div>
          <div className="map-pin pin-yes" style={{ left: '62%', top: '30%' }}>
            <div className="pin-dot"><span>🛒</span></div>
            <div className="pin-label">✓ Ravi Stationery</div>
          </div>
          <div className="map-pin pin-yes" style={{ left: '70%', top: '60%' }}>
            <div className="pin-dot"><span>🛒</span></div>
            <div className="pin-label">✓ Mohan Medicals</div>
          </div>
          <div className="map-pin pin-no" style={{ left: '25%', top: '58%' }}>
            <div className="pin-dot"><span>🏪</span></div>
            <div className="pin-label">✗ Kishore Kirana</div>
          </div>
          <div className="map-pin pin-no" style={{ left: '58%', top: '72%' }}>
            <div className="pin-dot"><span>🏪</span></div>
            <div className="pin-label">✗ Patel Provisions</div>
          </div>
          
          <div className="map-legend">
            <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--terra)' }}></div>You</div>
            <div className="legend-item"><div className="legend-dot" style={{ background: 'var(--sage)' }}></div>Available</div>
            <div className="legend-item"><div className="legend-dot" style={{ background: '#aaa' }}></div>Not available</div>
          </div>
          <div className="map-user-label">📍 Near <span id="mapCity">your location</span></div>
        </div>
      </div>
    </section>
  );
}
