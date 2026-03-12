import React, { useState, useRef } from 'react';
import { verifyAPI } from '../api/client';
import { useAuth } from '../hooks/useAuth';

export default function VerifyProductPage() {
  const { isAuthenticated } = useAuth();
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPreview(ev.target?.result);
        setError(null);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!preview) return;
    setScanning(true);
    setLoading(true);
    
    // Simulate prototype's 3-second wait for animation
    await new Promise(r => setTimeout(r, 3000));

    try {
      const token = isAuthenticated ? localStorage.getItem('token') : null;
      const resp = await verifyAPI.analyzeProduct({ 
        product_name: "Uploaded Product", 
        image_url: preview 
      }, token);
      
      setResult(resp);
    } catch (err) {
      setError("Analysis failed. Please try again.");
    } finally {
      setScanning(false);
      setLoading(false);
    }
  };

  const reset = () => {
    setPreview(null);
    setResult(null);
    setScanning(false);
    setError(null);
  };

  return (
    <div style={{ paddingTop: '68px' }}>
      <section className="checker-section" style={{ minHeight: 'calc(100vh - 68px)', display: 'flex', alignItems: 'center' }}>
        <div className="checker-inner">
          <div className="checker-hdr">
            <div className="chip">AI Authenticity Checker</div>
            <h2>Verify your purchase in seconds</h2>
            <p>Our advanced vision AI analyzes packaging, labels, and holograms to detect counterfeit products instantly.</p>
          </div>

          <div className="checker-main">
            {!preview ? (
              <div className="checker-upload" onClick={() => fileInputRef.current?.click()}>
                <div className="upload-icon">📸</div>
                <h3>Upload Product Photo</h3>
                <p>Ensure labels and packaging are clearly visible</p>
                <button className="upload-btn">Select Photo</button>
                <input type="file" ref={fileInputRef} onChange={handleFile} accept="image/*" style={{ display: 'none' }} />
              </div>
            ) : (
              <div className="checker-preview">
                <div className="preview-wrap">
                  <img src={preview} alt="Product Preview" className="p-img" />
                  {scanning && (
                    <div className="scan-layer">
                      <div className="scan-line"></div>
                      <div className="scan-ring"></div>
                      <div className="scan-txt">Analyzing pixels...</div>
                    </div>
                  )}
                </div>
                
                {!scanning && !result && (
                  <div className="preview-actions" style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button className="msubmit" onClick={startAnalysis} style={{ width: '200px' }}>Analyze Now</button>
                    <button className="btn-no" onClick={reset} style={{ padding: '12px 24px', borderRadius: '12px' }}>Clear</button>
                  </div>
                )}

                {result && (
                  <div className={`checker-result ${result.verdict === 'GENUINE' ? 'res-genuine' : result.verdict === 'FAKE' ? 'res-fake' : 'res-uncertain'}`} style={{ animation: 'cardIn .5s ease' }}>
                    <div className="res-badge">{result.verdict}</div>
                    <div className="res-score">Confidence Score: <strong>{result.score}%</strong></div>
                    <div className="res-details">
                      {result.checks?.packaging_consistency && (
                        <div className={`check-row ${result.checks.packaging_consistency === 'OK' ? 'check-pass' : 'check-fail'}`}>
                          <span>Packaging Consistency</span>
                        </div>
                      )}
                      {result.checks?.label_typography && (
                        <div className={`check-row ${result.checks.label_typography === 'OK' ? 'check-pass' : 'check-fail'}`}>
                          <span>Label Typography</span>
                        </div>
                      )}
                      {result.checks?.barcode_validity && (
                        <div className={`check-row ${result.checks.barcode_validity === 'OK' ? 'check-pass' : 'check-fail'}`}>
                          <span>Barcode Validity</span>
                        </div>
                      )}
                    </div>
                    <button className="msubmit" onClick={reset} style={{ marginTop: '20px', background: 'rgba(255,255,255,.2)' }}>Verify Another</button>
                  </div>
                )}
              </div>
            )}
            
            <div className="checker-info">
              <div className="c-info-card">
                <div className="c-info-icon">🔍</div>
                <h4>What we check</h4>
                <p>We analyze font weights, spacing, color hex codes, and material textures that are hard for counterfeiters to replicate exactly.</p>
              </div>
              <div className="c-info-card">
                <div className="c-info-icon">🤖</div>
                <h4>Trained on 1M+ images</h4>
                <p>Our model is continuously updated with the latest packaging variations from leading consumer brands in the Indian market.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="join-section" style={{ background: 'var(--soil)', color: 'var(--wheat)' }}>
        <div className="join-inner">
          <h2>Don't take chances with your health</h2>
          <p>Fake cosmetics and medicines can be dangerous. Use Local Finder to stay safe.</p>
          <div className="join-btns">
            <button className="join-p-btn">View Safe Brands</button>
          </div>
        </div>
      </section>
    </div>
  );
}
