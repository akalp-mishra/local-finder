import { useState } from 'react';
import { searchAPI } from '../../api/client';

export default function SearchSection() {
  const [location, setLocation] = useState('Use My Location');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState(null);

  const handleSearch = async () => {
    if (!coords) {
      showToast('⚠️ Please enable location to search');
      return;
    }

    if (!search.trim()) {
      showToast('⚠️ Please enter a product name');
      return;
    }

    try {
      setLoading(true);
      showToast('🔍 Searching nearby stores...');
      
      const results = await searchAPI.searchProducts(search, coords.latitude, coords.longitude, 3);
      
      console.log('Search results:', results);
      showToast(`✅ Found ${results.count || 0} stores with "${search}"`);
    } catch (err) {
      console.error('Search error:', err);
      showToast('❌ Search failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGeolocation = async () => {
    if ('geolocation' in navigator) {
      try {
        setLoading(true);
        showToast('📍 Getting your location...');
        
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setCoords({ latitude, longitude });
            setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
            showToast('✅ Location enabled');
            setLoading(false);
          },
          (error) => {
            console.error('Geolocation error:', error);
            showToast('❌ Location access denied. Using default location.');
            setLoading(false);
          }
        );
      } catch (err) {
        console.error('Error:', err);
        showToast('❌ Could not fetch location');
        setLoading(false);
      }
    }
  };

  const showToast = (message) => {
    const toast = document.getElementById('toast');
    if (toast) {
      toast.textContent = message;
      toast.style.transform = 'translateX(-50%) translateY(0)';
      setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(120px)';
      }, 3000);
    }
  };

  const fillSearch = (term) => {
    setSearch(term);
  };

  return (
    <section className="search-section" id="search">
      <div className="search-inner">
        <h2>What are you looking for?</h2>
        <p>Type any product — we'll reach nearby stores and get you answers fast.</p>
        
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="e.g. Casio FX-991ES calculator, red dupatta…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            disabled={loading}
          />
          <button className="loc-pill" onClick={handleGeolocation} disabled={loading}>
            📍 <span>{loading ? 'Detecting...' : location}</span>
          </button>
          <button className="search-btn" onClick={handleSearch} disabled={loading}>
            {loading ? 'Searching...' : 'Search Nearby →'}
          </button>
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
  );
}
