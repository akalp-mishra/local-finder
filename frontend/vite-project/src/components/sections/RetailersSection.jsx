export default function RetailersSection() {
  const scrollToJoin = () => {
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="retailers-section" id="retailers">
      <div className="retailers-text" style={{ animation: 'cardIn .6s ease both' }}>
        <div className="section-label">For Retailers</div>
        <div className="section-title" style={{ marginBottom: '20px' }}>No app. No software.<br/>Just your phone.</div>
        <p>Local Finder is built around the reality of small businesses. We don't ask you to change how you work — we work around you.</p>
        <div className="feature-list">
          <div className="feature-item">
            <div className="feature-icon">📱</div>
            <div className="feature-text"><strong>WhatsApp or SMS Responses</strong><span>A customer asks if you have a product — just reply YES or NO. That's it.</span></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📋</div>
            <div className="feature-text"><strong>Zero Inventory Management</strong><span>No need to upload product lists, maintain a catalogue, or update stock levels.</span></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌐</div>
            <div className="feature-text"><strong>Digital Visibility, Zero Effort</strong><span>Customers who never knew your store existed will start finding you.</span></div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🆓</div>
            <div className="feature-text"><strong>Free to Join</strong><span>Registration is completely free. We grow when local businesses grow.</span></div>
          </div>
        </div>
        <button className="btn-primary" onClick={scrollToJoin}>Register My Store →</button>
      </div>
      <div style={{ animation: 'cardIn .6s .2s ease both' }}>
        <div className="phone-mockup">
          <div className="phone-notch"></div>
          <div className="wa-ui">
            <div className="wa-header">
              <div className="wa-av">📍</div>
              <div><div className="wa-name">LocalFinder Bot</div><div className="wa-status">● Online</div></div>
            </div>
            <div className="msg-in">
              Hi Sharma Ji 🙏<br/>
              A customer near <strong className="msg-hi">your area</strong> is looking for:<br/><br/>
              <strong className="msg-hi">Casio FX-991ES Calculator</strong><br/><br/>
              Do you have it in stock?<br/>
              Reply <strong className="msg-hi">YES</strong> or <strong className="msg-hi">NO</strong>
              <div className="msg-t">2:34 PM</div>
            </div>
            <div className="msg-out">YES ✓<div className="msg-t">2:35 PM ✓✓</div></div>
            <div className="msg-in">
              ✅ Great! We've shown your store to the customer. They may call you soon.<br/><br/>
              <em className="msg-hi">📈 +1 discovery today</em>
              <div className="msg-t">2:35 PM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
