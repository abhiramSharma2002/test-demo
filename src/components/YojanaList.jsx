import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { yojanaData } from '../data/content'

const statusConfig = {
  active:   { label: '✅ चालू',  bg: 'var(--green-pale)',  color: 'var(--green)' },
  progress: { label: '⚡ जारी',  bg: '#FFF3E0',            color: '#E65100' },
  done:     { label: '✅ पूर्ण', bg: 'var(--green-pale)',  color: 'var(--green)' },
  planned:  { label: '🔜 जल्द', bg: '#E3F2FD',            color: 'var(--sky)' },
}

export default function YojanaList() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="yojana" style={{ background: 'white' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <span style={{ display: 'inline-flex', background: 'var(--saffron-pale)', color: 'var(--saffron)', borderRadius: 30, padding: '6px 16px', fontSize: 12, fontWeight: 600, marginBottom: 14, border: '1px solid rgba(255,107,0,0.2)' }}>
            📋 सरकारी योजनाएं
          </span>
          <h2 style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: 'clamp(22px, 5vw, 36px)', fontWeight: 800 }}>
            आपके लिए <span style={{ color: 'var(--saffron)' }}>योजनाएं</span>
          </h2>
        </div>
        <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {yojanaData.map((y, i) => {
            const s = statusConfig[y.status]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.08, type: 'spring', stiffness: 90 }}
                whileHover={{ x: 5, borderColor: 'var(--saffron)', boxShadow: '0 4px 20px rgba(255,107,0,0.1)' }}
                whileTap={{ scale: 0.99 }}
                style={{
                  background: 'white', borderRadius: 'var(--radius-sm)', padding: '16px 18px',
                  boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'center', gap: 14,
                  border: '1px solid rgba(0,0,0,0.05)', cursor: 'default', transition: 'border-color 0.2s',
                }}
              >
                <span style={{ fontSize: 28, flexShrink: 0 }}>{y.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{y.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{y.desc}</div>
                </div>
                <span style={{ flexShrink: 0, background: s.bg, color: s.color, borderRadius: 20, padding: '4px 12px', fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {s.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}