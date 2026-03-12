import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  
  const subscribeNews = (e) => {
    e.preventDefault();
    if (!email || email.indexOf('@') < 0) return;
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="foot-stats">
        <div className="fstat"><div className="fstat-n">2,400+</div><div className="fstat-l">Registered Stores</div></div>
        <div className="fstat"><div className="fstat-n">18,000+</div><div className="fstat-l">Searches This Month</div></div>
        <div className="fstat"><div className="fstat-n">12 Cities</div><div className="fstat-l">Currently Active</div></div>
        <div className="fstat"><div className="fstat-n">4.8 ★</div><div className="fstat-l">Customer Rating</div></div>
      </div>
      <div className="foot-grid">
        <div className="foot-brand">
          <span className="foot-brand-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#C4622D"/></svg>
            Local<span>Finder</span>
          </span>
          <p>Bridging the gap between what customers need and what local stores carry — one search at a time. Supporting neighbourhood businesses across India.</p>
          <div className="foot-socials">
            <a className="soc-ic" href="#">💬</a>
            <a className="soc-ic" href="#">📸</a>
            <a className="soc-ic" href="#">🐦</a>
            <a className="soc-ic" href="#">💼</a>
          </div>
        </div>
        <div className="foot-col">
          <h5>Platform</h5>
          <a href="#search">Search Products</a>
          <a href="#features">Features</a>
          <a href="#stores">Find Stores</a>
          <a href="#" onClick={(e) => { e.preventDefault(); }}>Log In</a>
          <a href="#" onClick={(e) => { e.preventDefault(); }}>Create Account</a>
        </div>
        <div className="foot-col">
          <h5>For Retailers</h5>
          <a href="#join">Register Your Store</a>
          <a href="#join">Onboarding Guide</a>
          <a href="#">How Responses Work</a>
          <a href="#">Success Stories</a>
          <a href="#">Retailer FAQ</a>
        </div>
        <div className="foot-col">
          <h5>Company</h5>
          <a href="#">About Local Finder</a>
          <a href="#">Press &amp; Media</a>
          <a href="#">Partner With Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Contact Us</a>
        </div>
      </div>
      <div className="foot-news">
        <div>
          <h4>Stay updated on new cities &amp; features</h4>
          <p>We'll notify you when Local Finder launches in your area.</p>
        </div>
        <form className="news-form" onSubmit={subscribeNews}>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" />
          <button type="submit">Subscribe →</button>
        </form>
      </div>
      <div className="foot-bottom">
        <p>© 2025 LocalFinder Technologies Pvt. Ltd. · Made with ❤️ for India's neighbourhood stores</p>
        <div className="foot-badges">
          <div className="fbadge">🇮🇳 Made in India</div>
          <div className="fbadge">🔒 Privacy First</div>
          <div className="fbadge">🆓 Free for Retailers</div>
        </div>
      </div>
    </footer>
  );
}
