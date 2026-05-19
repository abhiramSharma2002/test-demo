import { motion } from 'framer-motion'
import { statsData } from '../data/content'

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100svh',
        background: 'linear-gradient(160deg, #0D3B2E 0%, #1A5C3A 45%, #0F4C75 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '100px 20px 80px',
        textAlign: 'center',
      }}
    >
      {/* Animated bg orbs */}
      {[
        { left: '10%', top: '20%', color: 'rgba(255,107,0,0.13)', size: 400 },
        { left: '80%', top: '65%', color: 'rgba(212,160,23,0.10)', size: 350 },
        { left: '50%', top: '5%',  color: 'rgba(255,255,255,0.04)', size: 300 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
          style={{
            position: 'absolute',
            borderRadius: '50%',
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color}, transparent)`,
            left: orb.left,
            top: orb.top,
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      ))}

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 700,
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: 30,
            padding: '8px 20px',
            marginBottom: 24,
            color: 'rgba(255,255,255,0.9)',
            fontSize: 12,
            fontWeight: 500,
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: 8,
              height: 8,
              background: '#F0C040',
              borderRadius: '50%',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          🇮🇳 डिजिटल भारत · ग्राम स्वराज योजना · 2024
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 80 }}
          style={{
            fontFamily: "'Tiro Devanagari Hindi', serif",
            fontSize: 'clamp(30px, 9vw, 64px)',
            fontWeight: 900,
            color: 'white',
            lineHeight: 1.15,
            marginBottom: 12,
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}
        >
          सूर्यपुरा
          <br />
          <span style={{ color: '#F0C040' }}>ग्राम विकास पोर्टल</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          style={{
            fontSize: 'clamp(15px, 4vw, 20px)',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: 10,
          }}
        >
          हर घर तक विकास की रोशनी
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.5)',
            marginBottom: 40,
            fontStyle: 'italic',
          }}
        >
          "जब गाँव जागता है, तो पूरा देश जागता है"
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          {statsData.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, background: 'rgba(255,255,255,0.2)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 14,
                padding: '12px 18px',
                minWidth: 90,
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                textAlign: 'center',
                transition: 'background 0.2s',
                cursor: 'default',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(20px, 5vw, 26px)',
                  fontWeight: 800,
                  color: '#F0C040',
                  lineHeight: 1,
                }}
              >
                {s.num}{s.suffix}
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 5 }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 14,
            flexWrap: 'wrap',
            position: 'relative',
            zIndex: 3,
          }}
        >
          <motion.a
            href="#vikas"
            whileHover={{ y: -3, boxShadow: '0 10px 32px rgba(255,107,0,0.55)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'var(--saffron)',
              color: 'white',
              padding: '14px 30px',
              borderRadius: 50,
              fontSize: 15,
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(255,107,0,0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              minHeight: 50,
              fontFamily: "'Noto Sans Devanagari', sans-serif",
            }}
          >
            🌱 विकास देखें
          </motion.a>

          <motion.a
            href="#yojana"
            whileHover={{ y: -3, borderColor: 'white', background: 'rgba(255,255,255,0.14)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'transparent',
              color: 'white',
              padding: '14px 30px',
              borderRadius: 50,
              border: '2px solid rgba(255,255,255,0.4)',
              fontSize: 15,
              fontWeight: 500,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              minHeight: 50,
              transition: 'all 0.2s',
              fontFamily: "'Noto Sans Devanagari', sans-serif",
            }}
          >
            📋 योजनाओं की जानकारी
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll Indicator - fixed position, low z-index */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <motion.span
          animate={{ opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: 10,
            letterSpacing: 0.8,
            whiteSpace: 'nowrap',
          }}
        >
          नीचे स्क्रॉल करें
        </motion.span>

        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
            <path
              d="M2 2L11 11L20 2"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}