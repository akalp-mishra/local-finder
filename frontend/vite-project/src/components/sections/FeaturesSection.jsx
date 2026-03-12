export default function FeaturesSection() {
  return (
    <section className="features-section" id="features">
      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '52px', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <div className="section-label">Why Local Finder</div>
            <div className="section-title" style={{ marginBottom: 0, maxWidth: '520px' }}>Built for how India actually shops</div>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '.9rem', maxWidth: '320px', lineHeight: 1.8 }}>
            No delivery. No waiting.<br/>Walk in and buy — from stores right around the corner.
          </p>
        </div>

        <div className="bento-grid">
          {/* ROW 1: Truly Hyperlocal (wide) + Instant Answers */}
          <div className="bento-card bento-wide" style={{ animation: 'cardIn .5s ease both', background: 'linear-gradient(140deg,#1e0e06 0%,#3d1e0a 60%,#562810 100%)' }}>
            <div className="bento-title" style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '8px' }}>Truly Hyperlocal</div>
            <div className="bento-desc" style={{ color: 'rgba(245,230,200,.55)', maxWidth: '380px' }}>Stores within 3 km only — not a city-wide catalogue. Real neighbours, real shelves, real availability.</div>
            <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', alignItems: 'center', gap: '28px' }}>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 900, color: 'var(--terra)', lineHeight: 1 }}>3 km</div>
                <div style={{ fontSize: '.68rem', color: 'rgba(245,230,200,.35)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Search radius</div>
              </div>
              <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,.08)' }}></div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 900, color: 'var(--saffron)', lineHeight: 1 }}>&lt;5m</div>
                <div style={{ fontSize: '.68rem', color: 'rgba(245,230,200,.35)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Avg response</div>
              </div>
              <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,.08)' }}></div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 900, color: 'var(--sage)', lineHeight: 1 }}>2.4K+</div>
                <div style={{ fontSize: '.68rem', color: 'rgba(245,230,200,.35)', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>Stores listed</div>
              </div>
            </div>
          </div>

          <div className="bento-card" style={{ animation: 'cardIn .5s .1s ease both', background: '#FFFCF0', borderColor: 'rgba(232,146,42,.15)' }}>
            <div className="bento-title" style={{ color: 'var(--soil)', fontSize: '1.3rem', marginBottom: '10px' }}>Instant Answers</div>
            <div className="bento-desc" style={{ color: 'var(--muted)' }}>All nearby stores pinged simultaneously. No more calling five shops one by one — get a YES or NO in minutes.</div>
            <div style={{ marginTop: 'auto', paddingTop: '18px' }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 900, color: 'rgba(232,146,42,.18)', lineHeight: 1 }}>⚡</div>
            </div>
          </div>

          {/* ROW 2: No Delivery (tall) + Works on Any Phone + Supports Local */}
          <div className="bento-card bento-tall" style={{ animation: 'cardIn .5s .2s ease both', background: 'var(--terra)' }}>
            <div className="bento-title" style={{ color: '#fff', fontSize: '1.4rem', lineHeight: 1.2, marginBottom: '10px' }}>No Delivery.<br/>Just Discovery.</div>
            <div className="bento-desc" style={{ color: 'rgba(255,255,255,.72)' }}>We don't compete with Blinkit or Swiggy Instamart. We simply tell you which shop around the corner has it — right now.</div>
            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,.12)' }}>
              <div style={{ fontSize: '.78rem', fontWeight: 700, color: 'rgba(255,255,255,.45)', textTransform: 'uppercase', letterSpacing: '.5px' }}>Walk in &amp; buy today</div>
            </div>
          </div>

          <div className="bento-card" style={{ animation: 'cardIn .5s .25s ease both', background: '#F4F9F5', borderColor: 'rgba(107,143,113,.12)' }}>
            <div className="bento-title" style={{ color: 'var(--soil)', fontSize: '1.3rem', marginBottom: '10px' }}>Works on Any Phone</div>
            <div className="bento-desc" style={{ color: 'var(--muted)' }}>Retailers reply via WhatsApp or SMS — no app download, no training, no friction for small shop owners.</div>
          </div>

          <div className="bento-card" style={{ animation: 'cardIn .5s .3s ease both', background: '#FFF0F3', borderColor: 'rgba(212,82,110,.1)' }}>
            <div className="bento-title" style={{ color: 'var(--soil)', fontSize: '1.3rem', marginBottom: '10px' }}>Supports Local Business</div>
            <div className="bento-desc" style={{ color: 'var(--muted)' }}>Every search gives independent shops a shot at being found — no commission, no middlemen, just discovery.</div>
          </div>

          {/* ROW 3: Always Free (wide) + Works on Any Phone spillover handled above */}
          <div className="bento-card bento-wide" style={{ animation: 'cardIn .5s .35s ease both', background: 'var(--soil)' }}>
            <div className="bento-title" style={{ color: 'var(--wheat)', fontSize: '1.4rem', marginBottom: '8px' }}>Always Free</div>
            <div className="bento-desc" style={{ color: 'rgba(155,136,120,.7)', maxWidth: '480px' }}>Free to search for customers. Free to list your store as a retailer. We grow when local commerce grows — that's the whole point.</div>
            <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', gap: '16px' }}>
              <div style={{ background: 'rgba(107,143,113,.18)', borderRadius: '10px', padding: '10px 20px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 900, color: 'var(--sage)' }}>₹0</div>
                <div style={{ fontSize: '.65rem', color: 'rgba(155,136,120,.5)', textTransform: 'uppercase', letterSpacing: '.5px', marginTop: '2px' }}>For customers</div>
              </div>
              <div style={{ background: 'rgba(196,98,45,.18)', borderRadius: '10px', padding: '10px 20px', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 900, color: 'var(--terra)' }}>₹0</div>
                <div style={{ fontSize: '.65rem', color: 'rgba(155,136,120,.5)', textTransform: 'uppercase', letterSpacing: '.5px', marginTop: '2px' }}>For retailers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
