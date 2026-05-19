import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [submitted, setSubmitted] = useState(false)

  const inputStyle = {
    background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: 12, padding: '14px 18px', color: 'white', width: '100%',
    fontFamily: "'Noto Sans Devanagari', sans-serif", fontSize: 14,
    outline: 'none', minHeight: 48, boxSizing: 'border-box',
  }

  return (
    <section id="sampark" style={{ background: 'var(--text)', color: 'white', textAlign: 'center' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }} ref={ref}>
        <span style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.1)', color: 'var(--gold-light)', borderRadius: 30, padding: '6px 16px', fontSize: 12, fontWeight: 600, marginBottom: 14 }}>
          📬 हमसे जुड़ें
        </span>
        <h2 style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: 'clamp(22px, 5vw, 36px)', fontWeight: 800, marginBottom: 10 }}>
          अपनी <span style={{ color: 'var(--gold-light)' }}>बात पहुँचाएं</span>
        </h2>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', marginBottom: 32 }}>
          योजनाओं के लिए आवेदन, शिकायत या सुझाव — हम सुनते हैं
        </p>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ background: 'rgba(26,122,60,0.3)', border: '1px solid rgba(26,122,60,0.5)', borderRadius: 16, padding: '32px 24px', textAlign: 'center' }}
          >
            <div style={{ fontSize: 48, marginBottom: 12 }}>🙏</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>धन्यवाद!</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>आपका संदेश मिल गया। 24 घंटे में जवाब दिया जाएगा।</div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ type: 'spring', stiffness: 80 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
              <input style={inputStyle} type="text" placeholder="📝 आपका पूरा नाम" />
              <input style={inputStyle} type="tel" placeholder="📱 मोबाइल नंबर" />
              <select style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="">🎯 विषय चुनें</option>
                <option>🌾 किसान योजना</option>
                <option>🏠 आवास योजना</option>
                <option>🏫 शिक्षा सहायता</option>
                <option>💧 जल शिकायत</option>
                <option>🛣️ सड़क शिकायत</option>
                <option>💡 अन्य सुझाव</option>
              </select>
              <textarea style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }} placeholder="✍️ अपना संदेश लिखें..." />
            </div>
            <motion.button
              whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(255,107,0,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSubmitted(true)}
              style={{
                background: 'var(--saffron)', color: 'white', border: 'none', borderRadius: 50,
                padding: '16px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer',
                width: '100%', fontFamily: "'Noto Sans Devanagari', sans-serif",
                boxShadow: '0 4px 20px rgba(255,107,0,0.35)', minHeight: 52,
              }}
            >
              📨 संदेश भेजें
            </motion.button>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 12 }}>
              📞 पंचायत: 0522-XXXXXXX | सोम–शनि: 9am–5pm
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}