import React, { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import { authAPI } from '../../api/client.js'

export const AuthModal = ({ isOpen, mode = 'login', onClose, onSuccess }) => {
  const { login } = useAuth()
  const [tab, setTab] = useState(mode)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [signupRole, setSignupRole] = useState('customer')

  // Login form
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginRole, setLoginRole] = useState('customer')

  // Signup form
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPhone, setSignupPhone] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [storeName, setStoreName] = useState('')
  const [storeCategory, setStoreCategory] = useState('')
  const [storeArea, setStoreArea] = useState('')

  useEffect(() => {
    setTab(mode)
    setError('')
  }, [mode, isOpen])

  // Close on Escape
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); }
    if (isOpen) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; }
  }, [isOpen])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const response = await authAPI.login(loginEmail, loginPassword)
      if (response.token && response.user) {
        login(response.user, response.token)
        onSuccess?.()
        onClose()
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const fullName = firstName + (lastName ? ' ' + lastName : '')
      const response = await authAPI.signup(signupEmail, signupPassword, fullName, signupRole, signupPhone)
      if (response.token && response.user) {
        login(response.user, response.token)
        onSuccess?.()
        onClose()
      }
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const overlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay open" onClick={overlayClick}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-hd">
          <div className="modal-tabs">
            <button className={`mtab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setError(''); }}>Log In</button>
            <button className={`mtab ${tab === 'signup' ? 'active' : ''}`} onClick={() => { setTab('signup'); setError(''); }}>Create Account</button>
          </div>
          {tab === 'login' ? (
            <div id="hdLogin"><div className="modal-title">Welcome back 👋</div><div className="modal-sub">Log in to search products and manage your store</div></div>
          ) : (
            <div id="hdReg"><div className="modal-title">Join Local Finder</div><div className="modal-sub">Free forever — choose how you want to use the platform</div></div>
          )}
        </div>
        <div className="modal-bd">
          {error && (
            <div style={{ background: 'rgba(229,62,62,.08)', border: '1px solid rgba(229,62,62,.3)', borderRadius: '10px', padding: '10px 14px', fontSize: '.84rem', color: '#e53e3e', marginBottom: '12px' }}>
              ⚠️ {error}
            </div>
          )}

          {/* LOGIN */}
          {tab === 'login' && (
            <form id="fLogin" className="mform" onSubmit={handleLogin}>
              <button type="button" className="gbtn">🌐 Continue with Google</button>
              <div className="mdivider">or use email</div>
              <div className="fgrp"><label>Email Address</label><input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="yourname@email.com" required /></div>
              <div className="fgrp"><label>Password</label><input type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} placeholder="Enter your password" required /></div>
              <div className="fgrp">
                <label>I am logging in as</label>
                <select value={loginRole} onChange={e => setLoginRole(e.target.value)} style={{ padding: '13px 16px', border: '1.5px solid rgba(44,24,16,.15)', borderRadius: '12px', fontFamily: "'DM Sans',sans-serif", fontSize: '.91rem', color: 'var(--soil)', background: '#fff', outline: 'none', width: '100%' }}>
                  <option value="customer">🛍️ Customer</option>
                  <option value="retailer">🏪 Retailer / Shop Owner</option>
                </select>
              </div>
              <div style={{ textAlign: 'right', marginTop: '-4px' }}><a href="#" style={{ fontSize: '.8rem', color: 'var(--terra)', fontWeight: 600, textDecoration: 'none' }}>Forgot password?</a></div>
              <button type="submit" className="msubmit" disabled={isLoading}>{isLoading ? 'Logging in…' : 'Log In →'}</button>
              <div className="mfooter">No account? <a onClick={(e) => { e.preventDefault(); setTab('signup'); setError(''); }} style={{ cursor: 'pointer' }}>Create one free</a></div>
            </form>
          )}

          {/* REGISTER */}
          {tab === 'signup' && (
            <form id="fReg" className="mform" onSubmit={handleSignup}>
              <div>
                <div style={{ fontSize: '.74rem', fontWeight: 700, color: 'var(--dusk)', letterSpacing: '.5px', textTransform: 'uppercase', marginBottom: '10px' }}>I am a…</div>
                <div className="role-sel">
                  <div className={`role-btn ${signupRole === 'customer' ? 'selected' : ''}`} onClick={() => setSignupRole('customer')}>
                    <span className="role-icon">🛍️</span>
                    <div className="role-nm">Customer</div>
                    <div className="role-ds">Search &amp; find products</div>
                  </div>
                  <div className={`role-btn ${signupRole === 'retailer' ? 'selected' : ''}`} onClick={() => setSignupRole('retailer')}>
                    <span className="role-icon">🏪</span>
                    <div className="role-nm">Retailer</div>
                    <div className="role-ds">List my store</div>
                  </div>
                </div>
              </div>
              <div className="frow">
                <div className="fgrp"><label>First Name</label><input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Rahul" required /></div>
                <div className="fgrp"><label>Last Name</label><input type="text" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Sharma" /></div>
              </div>
              <div className="fgrp"><label>Email Address</label><input type="email" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} placeholder="yourname@email.com" required /></div>
              <div className="fgrp"><label>Phone (WhatsApp)</label><input type="tel" value={signupPhone} onChange={e => setSignupPhone(e.target.value)} placeholder="+91 98765 43210" required /></div>
              <div className="fgrp"><label>Password</label><input type="password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} placeholder="Create a strong password" required /></div>
              
              {signupRole === 'retailer' && (
                <div className="extra-fields show">
                  <hr style={{ border: 'none', borderTop: '1px solid rgba(44,24,16,.1)' }} />
                  <div style={{ fontSize: '.74rem', fontWeight: 700, color: 'var(--terra)', letterSpacing: '.5px', textTransform: 'uppercase' }}>Store Details</div>
                  <div className="fgrp"><label>Store Name</label><input type="text" value={storeName} onChange={e => setStoreName(e.target.value)} placeholder="e.g. Sharma General Store" /></div>
                  <div className="frow">
                    <div className="fgrp">
                      <label>Category</label>
                      <select value={storeCategory} onChange={e => setStoreCategory(e.target.value)}>
                        <option value="">Select…</option>
                        <option>General / Kirana</option>
                        <option>Medical / Pharmacy</option>
                        <option>Stationery / Books</option>
                        <option>Electronics</option>
                        <option>Clothing / Textiles</option>
                        <option>Hardware</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="fgrp"><label>City / Area</label><input type="text" value={storeArea} onChange={e => setStoreArea(e.target.value)} placeholder="Your city" /></div>
                  </div>
                </div>
              )}
              
              <button type="submit" className="msubmit" disabled={isLoading}>{isLoading ? 'Creating account…' : 'Create Free Account →'}</button>
              <div className="mfooter">Already have an account? <a onClick={(e) => { e.preventDefault(); setTab('login'); setError(''); }} style={{ cursor: 'pointer' }}>Log in</a></div>
              <p style={{ fontSize: '.72rem', color: 'var(--muted)', textAlign: 'center', lineHeight: 1.5 }}>By registering you agree to our <a href="#" style={{ color: 'var(--terra)' }}>Terms</a> and <a href="#" style={{ color: 'var(--terra)' }}>Privacy Policy</a></p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default AuthModal
