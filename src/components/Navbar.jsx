import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'विकास', href: '#vikas' },
    { label: 'योजनाएं', href: '#yojana' },
    { label: 'संपर्क', href: '#sampark' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: '2px solid var(--saffron)',
          padding: '10px 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.10)' : '0 2px 12px rgba(255,107,0,0.08)',
          transition: 'box-shadow 0.3s',
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', minHeight: 'auto' }}>
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--saffron), var(--gold))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, boxShadow: '0 2px 8px rgba(255,107,0,0.3)',
              flexShrink: 0,
            }}
          >☀️</motion.div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--saffron)', lineHeight: 1.2 }}>सूर्यपुरा ग्राम पोर्टल</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Digital India Initiative</div>
          </div>
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <a key={l.label} href={l.href} style={{
              fontSize: 13, padding: '6px 14px', borderRadius: 20,
              textDecoration: 'none', color: 'var(--text-muted)', fontWeight: 500,
              transition: 'all 0.2s', minHeight: 'auto',
            }}
              onMouseEnter={e => { e.target.style.background = 'var(--saffron-pale)'; e.target.style.color = 'var(--saffron)' }}
              onMouseLeave={e => { e.target.style.background = ''; e.target.style.color = 'var(--text-muted)' }}
            >{l.label}</a>
          ))}
          <a href="#sampark" style={{
            background: 'var(--saffron)', color: 'white', borderRadius: 20,
            padding: '7px 18px', fontSize: 13, fontWeight: 600, textDecoration: 'none',
            boxShadow: '0 2px 8px rgba(255,107,0,0.3)', transition: 'all 0.2s', minHeight: 'auto',
          }}>📋 आवेदन</a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="mobile-menu-btn"
          style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: 8,
            display: 'flex', flexDirection: 'column', gap: 5, minHeight: 'auto',
          }}
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <motion.span
              key={i}
              animate={menuOpen ? (i === 0 ? { rotate: 45, y: 7 } : i === 1 ? { opacity: 0 } : { rotate: -45, y: -7 }) : { rotate: 0, y: 0, opacity: 1 }}
              style={{ display: 'block', width: 24, height: 2, background: 'var(--saffron)', borderRadius: 2, transformOrigin: 'center' }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            style={{
              position: 'fixed', top: 62, left: 0, right: 0, zIndex: 999,
              background: 'white', padding: '16px 20px 20px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
              borderBottom: '2px solid var(--saffron-pale)',
            }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block', padding: '14px 16px', borderRadius: 12,
                  textDecoration: 'none', color: 'var(--text)', fontWeight: 600,
                  fontSize: 16, marginBottom: 6,
                  background: 'var(--saffron-pale)',
                }}
              >{l.label}</motion.a>
            ))}
            <a href="#sampark" onClick={() => setMenuOpen(false)} style={{
              display: 'block', padding: '14px 16px', borderRadius: 12,
              textDecoration: 'none', color: 'white', fontWeight: 700,
              fontSize: 16, background: 'var(--saffron)', textAlign: 'center',
              marginTop: 8, boxShadow: '0 4px 16px rgba(255,107,0,0.3)',
            }}>📋 आवेदन करें</a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 640px) { .mobile-menu-btn { display: none !important; } }
        @media (max-width: 639px) { .desktop-nav { display: none !important; } }
      `}</style>
    </>
  )
}