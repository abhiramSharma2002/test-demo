import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function LeaderSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section style={{
      background: 'linear-gradient(135deg, #0D3B2E, #1A5C3A)',
      color: 'white', textAlign: 'center', padding: '64px 20px',
    }}>
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 100 }}
          ref={ref}
          style={{
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 24, padding: '36px 24px',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Avatar */}
          <div style={{ position: 'relative', width: 100, height: 100, margin: '0 auto 20px' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: -8, borderRadius: '50%',
                border: '2px dashed rgba(212,160,23,0.5)',
              }}
            />
            <div style={{
              width: 100, height: 100, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--saffron), var(--gold))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 42,
            }}>👨‍💼</div>
          </div>

          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--gold-light)', marginBottom: 4 }}>
            श्री रामप्रताप यादव
          </div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>
            सरपंच, सूर्यपुरा ग्राम पंचायत | विकास राजदूत
          </div>

          <blockquote style={{
            fontFamily: "'Tiro Devanagari Hindi', serif",
            fontSize: 15, fontStyle: 'italic', color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.7, borderLeft: '3px solid var(--gold)',
            paddingLeft: 16, textAlign: 'left', marginBottom: 24,
          }}>
            "हमारे गाँव का हर बच्चा पढ़ेगा, हर किसान को उचित मूल्य मिलेगा, हर परिवार के घर बिजली और पानी पहुँचेगा।"
          </blockquote>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {['🎓 शिक्षा', '🌾 किसान', '🛣️ सड़क', '📱 डिजिटल', '💧 जल'].map(tag => (
              <span key={tag} style={{
                background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 20, padding: '5px 14px', fontSize: 12, color: 'rgba(255,255,255,0.8)',
              }}>{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}