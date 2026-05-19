import { motion } from 'framer-motion'
import { statsData } from '../data/content'

export default function Hero() {
  return (
    <section id="home" style={{
      minHeight: '100svh',
      background: 'linear-gradient(160deg, #0D3B2E 0%, #1A5C3A 45%, #0F4C75 100%)',
      position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: '100px 20px 72px', textAlign: 'center',
    }}>
      {/* Animated bg orbs */}
      {[
        { cx: '15%', cy: '25%', color: 'rgba(255,107,0,0.13)', size: 400 },
        { cx: '85%', cy: '70%', color: 'rgba(212,160,23,0.10)', size: 350 },
        { cx: '50%', cy: '5%', color: 'rgba(255,255,255,0.04)', size: 300 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
          style={{
            position: 'absolute', borderRadius: '50%',
            width: orb.size, height: orb.size,
            background: `radial-gradient(circle, ${orb.color}, transparent)`,
            left: orb.cx, top: orb.cy,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 700, margin: '0 auto' }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 30, padding: '8px 20px', marginBottom: 24,
            color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: 500,
            backdropFilter: 'blur(8px)',
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ width: 8, height: 8, background: 'var(--gold-light)', borderRadius: '50%', display: 'inline-block' }}
          />
          🇮🇳 डिजिटल भारत · ग्राम स्वराज योजना · 2024
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 80 }}
          style={{
            fontFamily: "'Tiro Devanagari Hindi', serif",
            fontSize: 'clamp(30px, 9vw, 64px)',
            fontWeight: 900, color: 'white', lineHeight: 1.15,
            marginBottom: 10, textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}
        >
          सूर्यपुरा<br />
          <span style={{ color: 'var(--gold-light)' }}>ग्राम विकास पोर्टल</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{ fontSize: 'clamp(15px, 4vw, 20px)', color: 'rgba(255,255,255,0.8)', marginBottom: 10 }}
        >
          हर घर तक विकास की रोशनी
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 36, fontStyle: 'italic' }}
        >
          "जब गाँव जागता है, तो पूरा देश जागता है"
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 36 }}
        >
          {statsData.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, background: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 12, padding: '12px 18px', minWidth: 95,
                backdropFilter: 'blur(8px)', textAlign: 'center', cursor: 'default',
                transition: 'background 0.2s',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--gold-light)', lineHeight: 1 }}>{s.num}{s.suffix}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}
        >
          <motion.a
            href="#vikas"
            whileHover={{ y: -3, boxShadow: '0 8px 30px rgba(255,107,0,0.5)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'var(--saffron)', color: 'white', padding: '14px 28px',
              borderRadius: 50, fontSize: 14, fontWeight: 600, textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(255,107,0,0.4)', display: 'inline-flex',
              alignItems: 'center', gap: 8, minHeight: 44,
            }}
          >🌱 विकास देखें</motion.a>
          <motion.a
            href="#yojana"
            whileHover={{ y: -3, borderColor: 'white', background: 'rgba(255,255,255,0.12)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'transparent', color: 'white', padding: '14px 28px',
              borderRadius: 50, border: '2px solid rgba(255,255,255,0.4)',
              fontSize: 14, fontWeight: 500, textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44,
              transition: 'all 0.2s',
            }}
          >📋 योजनाओं की जानकारी</motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1.2 }}
  style={{
    position: 'absolute', bottom: 28, left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
  }}
>
  <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 11, letterSpacing: 1 }}>
    नीचे स्क्रॉल करें
  </span>
  <motion.div
    animate={{ y: [0, 8, 0] }}
    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}
  >
    {/* Chevron double arrow */}
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5 7L10 12L15 7" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ marginTop: -8, opacity: 0.3 }}>
      <path d="M5 7L10 12L15 7" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </motion.div>
</motion.div>
    </section>
  )
}