import React, { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth.js'

export const Navigation = ({ onNavigate, onOpenModal, onOpenDashboard, currentPage }) => {
  const { user, isAuthenticated, logout } = useAuth()
  const [isScrolled, setIsScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    setDropdownOpen(false)
    onNavigate('home')
  }

  return (
    <nav className={isScrolled ? 'scrolled' : ''}>
      <div className="logo" onClick={() => onNavigate('home')}>
        Local<span>Finder</span>
      </div>

      <div className="nav-links">
        <a onClick={() => onNavigate('home')} className={currentPage === 'home' ? 'active' : ''}>Home</a>
        <a onClick={() => onNavigate('features')} className={currentPage === 'features' ? 'active' : ''}>Features</a>
        <a onClick={() => onNavigate('find')} className={currentPage === 'find' ? 'active' : ''}>Find Stores</a>
        <a onClick={() => onNavigate('retailers')} className={currentPage === 'retailers' ? 'active' : ''}>For Retailers</a>
        <a onClick={() => onNavigate('verify')} className={currentPage === 'verify' ? 'active' : ''}>Verify Product</a>
      </div>

      <div className="nav-btns">
        {!isAuthenticated ? (
          <>
            <button className="btn-login" onClick={() => onOpenModal('login')}>Log In</button>
            <button className="btn-register" onClick={() => onOpenModal('register')}>Register Free →</button>
          </>
        ) : (
          <div className="user-pill-wrap" style={{ position: 'relative' }} ref={dropdownRef}>
            <button className="user-pill" style={{ display: 'flex' }} onClick={() => setDropdownOpen(!dropdownOpen)}>
              <span>👤</span>
              {user?.name?.split(' ')[0] || 'Account'}
            </button>
            <div className={`user-dropdown ${dropdownOpen ? 'open' : ''}`}>
              <div className="udrop-name">{user?.name}</div>
              <div className="udrop-role">{user?.role}</div>
              <div style={{ height: '1px', background: 'rgba(44,24,16,.08)', margin: '12px 0' }}></div>
              <a onClick={() => { onOpenDashboard(); setDropdownOpen(false); }}>📊 My Dashboard</a>
              <a onClick={() => { onNavigate('find'); setDropdownOpen(false); }}>🔍 Search Products</a>
              <a onClick={() => { onNavigate('verify'); setDropdownOpen(false); }}>🤖 Verify Product</a>
              <div style={{ height: '1px', background: 'rgba(44,24,16,.08)', margin: '12px 0' }}></div>
              <a onClick={handleLogout} style={{ color: '#e53e3e' }}>🚪 Log Out</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
