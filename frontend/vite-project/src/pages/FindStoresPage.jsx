import React, { useState, useEffect, useRef } from 'react';
import { searchAPI } from '../api/client';

export default function FindStoresPage() {
  const [search, setSearch] = useState('');
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userPlace, setUserPlace] = useState('Detecting…');
  const [userLat, setUserLat] = useState(null);
  const [userLng, setUserLng] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [resultQuery, setResultQuery] = useState('');
  const searchInputRef = useRef(null);

  const MOCK_STORES = [
    { id: 1, name: 'Ravi Stationery & Books', type: 'Stationery • General Store', distance: '1.2 km', address: 'Near Old Bus Stand', phone: '+919876543210', hours: '9:30 PM', available: true, icon: '📚' },
    { id: 2, name: 'Sharma General Store', type: 'General • Electronics', distance: '1.8 km', address: 'Main Market, Block C', phone: '+918765432109', hours: '8:00 PM', available: true, icon: '🏪' },
    { id: 3, name: 'Gupta Electronics Corner', type: 'Electronics • Stationery', distance: '2.6 km', address: 'Sector 16 Market', phone: '+917654321098', hours: '10:00 PM', available: true, icon: '🔧' },
    { id: 4, name: 'Patel Medical Store', type: 'Pharmacy • Medical', distance: '0.8 km', address: 'Near Police Station', phone: '+916543210987', hours: '10:30 PM', available: false, icon: '💊' },
    { id: 5, name: 'Khan Fashion Hub', type: 'Clothing • Textiles', distance: '2.1 km', address: 'Market Square', phone: '+915432109876', hours: '9:00 PM', available: true, icon: '👔' },
    { id: 6, name: 'Singh Hardware & Tools', type: 'Hardware • Tools', distance: '3.2 km', address: 'Industrial Area', phone: '+914321098765', hours: '9:00 PM', available: true, icon: '🔩' },
  ];

  function reverseGeocode(lat, lng, cb) {
    fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { 'Accept-Language': 'en', 'User-Agent': 'LocalFinder/1.0' } })
      .then(r => r.json())
      .then(d => {
        const a = d.address || {};
        const parts = [];
        const sub = a.suburb || a.neighbourhood || a.quarter || '';
        const city = a.city || a.town || a.municipality || a.village || a.county || '';
        if (sub) parts.push(sub);
        if (city && city !== sub) parts.push(city);
        cb(parts.length ? parts.join(', ') : (d.display_name || '').split(',').slice(0, 2).join(', ').trim() || 'Your Location');
      })
      .catch(() => cb(`Lat ${lat.toFixed(2)}, Lng ${lng.toFixed(2)}`));
  }

  function detectLocation() {
    setUserPlace('Detecting…');
    if (!navigator.geolocation) { setUserPlace('Location unavailable'); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLat(pos.coords.latitude);
        setUserLng(pos.coords.longitude);
        reverseGeocode(pos.coords.latitude, pos.coords.longitude, (name) => setUserPlace(name));
      },
      () => setUserPlace('Location off'),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  }

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLat(pos.coords.latitude);
          setUserLng(pos.coords.longitude);
          reverseGeocode(pos.coords.latitude, pos.coords.longitude, (name) => setUserPlace(name));
        },
        () => setUserPlace('Your Area'),
        { timeout: 10000, maximumAge: 30000 }
      );
    } else {
      setUserPlace('Your Area');
    }
    setStores(MOCK_STORES);
  }, []);

  async function triggerSearch() {
    const q = search.trim();
    if (!q) return;
    setLoading(true);
    setHasSearched(true);
    setResultQuery(q);
    try {
      const lat = userLat || 22.5726;
      const lng = userLng || 88.3639;
      const response = await searchAPI.getNearbyStores(lat, lng, 5);
      if (response && response.length > 0) {
        const transformed = response.map(store => ({
          id: store.id,
          name: store.name,
          type: store.category || 'General Store',
          distance: `${(store.distance || 0).toFixed(1)} km`,
          address: store.address || '',
          phone: store.phone || '+91 00000 00000',
          hours: store.hours || '9:00 PM',
          available: true,
          icon: '🏪'
        }));
        setStores(transformed);
      } else {
        setStores(MOCK_STORES);
      }
    } catch {
      setStores(MOCK_STORES);
    } finally {
      setLoading(false);
    }
  }

  function fillSearch(val) {
    setSearch(val);
    searchInputRef.current?.focus();
  }

  return (
    <div style={{ paddingTop: '68px' }}>
      {/* SEARCH SECTION */}
      <section className="search-section" id="search">
        <div className="search-inner">
          <h2>What are you looking for?</h2>
          <p>Type any product — we'll reach nearby stores and get you answers fast.</p>
          <div className="search-box">
            <span>🔍</span>
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && triggerSearch()}
              placeholder="e.g. Casio FX-991ES calculator, red dupatta…"
            />
            <button className="loc-pill" onClick={detectLocation}>
              📍 <span>{userPlace}</span>
            </button>
            <button className="search-btn" onClick={triggerSearch}>Search Nearby →</button>
          </div>
          <div className="search-tags">
            <div className="tag-pill" onClick={() => fillSearch('Casio calculator')}>Casio Calculator</div>
            <div className="tag-pill" onClick={() => fillSearch('Basmati rice 5kg')}>Basmati Rice 5kg</div>
            <div className="tag-pill" onClick={() => fillSearch('Mustard oil')}>Mustard Oil</div>
            <div className="tag-pill" onClick={() => fillSearch('Red dupatta')}>Red Dupatta</div>
            <div className="tag-pill" onClick={() => fillSearch('Paracetamol 500mg')}>Paracetamol</div>
            <div className="tag-pill" onClick={() => fillSearch('Blue ink pen')}>Blue Ink Pen</div>
          </div>
        </div>
      </section>

      {/* RESULTS SECTION */}
      <section className="demo-section" id="stores">
        <div className="demo-inner">
          {hasSearched && !loading && (
            <div className="search-result-bar">
              <span>🔍</span>
              <div>
                <div className="result-query">"{resultQuery}"</div>
                <div className="result-meta">📍 {userPlace}</div>
              </div>
              <div className="result-count">{stores.length} stores found</div>
            </div>
          )}

          {loading && (
            <div className="empty-state">
              <div className="empty-icon">
                <div className="scan-ring" style={{ margin: '0 auto 16px' }}></div>
              </div>
              <h4>Searching nearby stores…</h4>
              <p>Pinging stores in {userPlace}</p>
            </div>
          )}

          {!loading && stores.length > 0 && (
            <div className="stores-grid">
              {stores.map((store, idx) => (
                <div className="store-card" key={store.id} style={{ animation: `cardIn .5s ${idx * 0.1}s ease both` }}>
                  <div className="store-header">
                    <div className="store-avatar">{store.icon}</div>
                    {store.available ? (
                      <div className="avail-badge">✓ Available</div>
                    ) : (
                      <div className="avail-badge" style={{ background: 'rgba(155,136,120,.1)', border: '1px solid rgba(155,136,120,.2)', color: 'var(--muted)' }}>✕ Unavailable</div>
                    )}
                  </div>
                  <div className="store-name">{store.name}</div>
                  <div className="store-type">{store.type}</div>
                  <div className="store-info">
                    {store.address && <div className="info-row">📍 <strong>{store.distance}</strong> — {store.address}</div>}
                    <div className="info-row">📞 <strong>{store.phone}</strong></div>
                    <div className="info-row">⏰ Open till <strong>{store.hours}</strong></div>
                  </div>
                  <div className="store-actions">
                    <a href={`tel:${store.phone}`} className="btn-call" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>📞 Call Now</a>
                    <button className="btn-mapbtn">🗺️ Map</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && stores.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h4>No stores found</h4>
              <p>Try searching for a product to find nearby stores that carry it.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
