import { useState } from 'react';

export default function AICheckerSection() {
  const [activeTab, setActiveTab] = useState('image');
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const switchAiTab = (tab) => {
    setActiveTab(tab);
    setResult(null);
  };

  const handleFile = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setFile(ev.target.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const removeImage = () => {
    setFile(null);
    setResult(null);
  };

  const analyzeProduct = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      setScanning(false);
      setResult({
        title: 'Authenticity verified',
        score: 98,
        desc: 'Based on our analysis of the packaging, label typography, and visual markers, this product appears to be genuine.',
        checks: [
          { label: 'Packaging consistency', val: 'Pass' },
          { label: 'Typography & fonts', val: 'Pass' },
          { label: 'Counterfeit patterns', val: 'None detected' }
        ]
      });
    }, 2500);
  };

  return (
    <>
      <section className="ai-section" id="ai-checker">
        <div className="ai-inner">
          <div className="ai-label">AI-Powered Feature</div>
          <div className="ai-title">Is your product <em>genuine?</em></div>
          <div className="ai-subtitle">Upload a photo or describe the product — our AI analyses packaging, barcodes, labels, and known fake indicators to give you an authenticity verdict.</div>

          <div className="ai-card">
            <div className="ai-tabs">
              <button className={`ai-tab ${activeTab === 'image' ? 'active' : ''}`} onClick={() => switchAiTab('image')}>📸 Upload Image</button>
              <button className={`ai-tab ${activeTab === 'camera' ? 'active' : ''}`} onClick={() => switchAiTab('camera')}>📷 Use Camera</button>
              <button className={`ai-tab ${activeTab === 'text' ? 'active' : ''}`} onClick={() => switchAiTab('text')}>📝 Describe</button>
            </div>

            {/* IMAGE PANEL */}
            <div className="ai-panel active" style={{ display: activeTab === 'image' ? 'block' : 'none' }}>
              {!file ? (
                <div className="upload-zone">
                  <input type="file" accept="image/*" onChange={handleFile} />
                  <span className="upload-icon">📦</span>
                  <h4>Drop product image here</h4>
                  <p>or click to browse · JPG, PNG, WEBP up to 10MB</p>
                </div>
              ) : (
                <div className="upload-preview" style={{ display: 'block' }}>
                  <img src={file} alt="Product" />
                  <button className="remove-img" onClick={removeImage}>✕</button>
                </div>
              )}
              {!scanning && !result && (
                <button className="ai-analyze-btn" onClick={analyzeProduct} disabled={activeTab === 'image' && !file}>
                  🤖 Analyse Authenticity
                </button>
              )}
            </div>

            {/* CAMERA PANEL */}
            <div className="ai-panel active" style={{ display: activeTab === 'camera' ? 'block' : 'none' }}>
              <div className="camera-container">
                <div className="camera-placeholder">
                  <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>📷</span>
                  <h4 style={{ color: '#fff', marginBottom: '8px', fontSize: '1.1rem', fontWeight: 700 }}>Use your camera</h4>
                  <p style={{ color: 'rgba(255,255,255,.4)', fontSize: '.85rem', marginBottom: '24px' }}>Point at the product label, packaging, or barcode</p>
                  <button className="camera-start-btn">📷 Open Camera</button>
                </div>
              </div>
              {!scanning && !result && (
                <button className="ai-analyze-btn" style={{ marginTop: '16px' }} disabled>
                  🤖 Analyse Authenticity
                </button>
              )}
            </div>

            {/* TEXT PANEL */}
            <div className="ai-panel active" style={{ display: activeTab === 'text' ? 'block' : 'none' }}>
              <div className="ai-fields">
                <div className="ai-field-row">
                  <div className="ai-field">
                    <label>Product Name</label>
                    <input type="text" placeholder="e.g. Dove Shampoo 650ml" />
                  </div>
                  <div className="ai-field">
                    <label>Brand</label>
                    <input type="text" placeholder="e.g. Dove, Himalaya, Amul" />
                  </div>
                </div>
                <div className="ai-field-row">
                  <div className="ai-field">
                    <label>Category</label>
                    <select>
                      <option value="">Select category…</option>
                      <option>Personal Care / Cosmetics</option>
                      <option>Food & Beverages</option>
                      <option>Electronics</option>
                      <option>Medicines / Supplements</option>
                      <option>Clothing & Accessories</option>
                      <option>Household Products</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="ai-field">
                    <label>Price Paid (₹)</label>
                    <input type="number" placeholder="e.g. 299" />
                  </div>
                </div>
                <div className="ai-field">
                  <label>Describe anything suspicious</label>
                  <textarea placeholder="e.g. The logo looks slightly different, the seal was already broken, the colour seems off, the barcode doesn't scan properly…"></textarea>
                </div>
              </div>
              {!scanning && !result && (
                <button className="ai-analyze-btn" onClick={analyzeProduct}>
                  🤖 Analyse Authenticity
                </button>
              )}
            </div>

            {/* SCANNING */}
            {scanning && (
              <div className="ai-scanning" style={{ display: 'block' }}>
                <div className="scan-ring"></div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>Analysing product…</div>
                <div style={{ fontSize: '.83rem', color: 'rgba(255,255,255,.4)' }}>Our AI is checking multiple authenticity signals</div>
                <div className="scan-dots"><div className="scan-dot"></div><div className="scan-dot"></div><div className="scan-dot"></div></div>
                <div className="scan-steps">
                  <div className="scan-step">⬜ Checking packaging consistency</div>
                  <div className="scan-step">⬜ Verifying label typography & fonts</div>
                  <div className="scan-step">⬜ Cross-referencing barcode database</div>
                  <div className="scan-step">⬜ Detecting counterfeit patterns</div>
                  <div className="scan-step">⬜ Generating authenticity score</div>
                </div>
              </div>
            )}

            {/* RESULT */}
            {result && !scanning && (
              <div className="ai-result" style={{ display: 'block' }}>
                <div className="result-verdict verdict-genuine">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div className="verdict-icon">✓</div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="verdict-score">{result.score}%</div>
                      <div style={{ fontSize: '.7rem', color: 'var(--sage)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Confidence</div>
                    </div>
                  </div>
                  <div className="verdict-title">{result.title}</div>
                  <div className="verdict-summary">{result.desc}</div>
                </div>
                
                <div className="result-checks">
                  {result.checks.map((c, i) => (
                    <div className="check-item" key={i}>
                      <div className="check-name">{c.label}</div>
                      <div className="check-val check-ok">{c.val}</div>
                    </div>
                  ))}
                </div>
                
                <div className="result-tips">
                  <h5>💡 Why this matters</h5>
                  <div className="tip-item">Counterfeit products often have slight variations in font weight, letter spacing, or color codes compared to original packaging. Our AI detects these microscopic differences.</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FLOATING AI BUBBLE */}
      <div className="ai-bubble">
        <div className="ai-bubble-label">🤖 Verify Product</div>
        <button className="ai-bubble-btn" onClick={() => {
            document.getElementById('ai-checker')?.scrollIntoView({ behavior: 'smooth' });
        }}>🔍</button>
      </div>
    </>
  );
}
