export default function HeroSection() {
  const scrollToSearch = () => {
    document.getElementById('search')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRetailerNav = () => {
    window.location.href = '/retailers';
  };

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-dots"></div>
      <div className="hero-content">
        <div className="hero-tag">Hyperlocal Product Discovery</div>
        <h1>Find It.<br/><em className="hero-nearby">Nearby.</em><br/>Right Now.</h1>
        <p>Stop wandering from shop to shop. Local Finder instantly connects you to nearby stores that have exactly what you're looking for — no delivery, no waiting, just walk in and buy.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={scrollToSearch}>🔍 Search a Product</button>
          <button className="btn-outline" onClick={handleRetailerNav}>I'm a Retailer</button>
        </div>
        <div className="hero-stats">
          <div><div className="stat-num">2.4K+</div><div className="stat-label">Local Stores</div></div>
          <div><div className="stat-num">3 km</div><div className="stat-label">Search Radius</div></div>
          <div><div className="stat-num">&lt;5 min</div><div className="stat-label">Avg. Response</div></div>
        </div>
      </div>
    </section>
  );
}
