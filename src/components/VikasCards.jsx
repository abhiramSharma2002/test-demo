import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { vikasData } from '../data/content'

const colorMap = {
  saffron: { bg: 'var(--saffron-pale)', bar: 'var(--saffron)', top: 'var(--saffron)', icon: '#FFF3E8' },
  green:   { bg: 'var(--green-pale)',   bar: 'var(--green)',   top: 'var(--green)',   icon: '#E8F5EE' },
  sky:     { bg: '#E3F2FD',             bar: 'var(--sky)',     top: 'var(--sky)',     icon: '#E3F2FD' },
  gold:    { bg: '#FFF8E1',             bar: 'var(--gold)',    top: 'var(--gold)',    icon: '#FFF8E1' },
}

function VikasCard({ item, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const c = colorMap[item.color]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 80 }}
      whileHover={{ y: -6, boxShadow: 'var(--shadow-hover)' }}
      whileTap={{ scale: 0.98 }}
      style={{
        background: 'white', borderRadius: 'var(--radius)', padding: '26px 20px',
        boxShadow: 'var(--shadow)', border: '1px solid rgba(0,0,0,0.06)',
        position: 'relative', overflow: 'hidden', cursor: 'default',
      }}
    >
      {/* Top color bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: c.top, borderRadius: '16px 16px 0 0' }} />

      <div style={{ width: 52, height: 52, borderRadius: 14, background: c.icon, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, marginBottom: 14 }}>
        {item.icon}
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 16 }}>{item.desc}</p>

      {/* Progress Bar */}
      <div style={{ height: 6, background: '#F0F0F0', borderRadius: 10, overflow: 'hidden', marginBottom: 8 }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${item.progress}%` } : {}}
          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
          style={{ height: '100%', background: c.bar, borderRadius: 10 }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)' }}>
        <span>प्रगति: {item.progress}%</span>
        <span>{item.progressLabel}</span>
      </div>
    </motion.div>
  )
}

export default function VikasCards() {
  return (
    <section id="vikas" style={{ background: 'var(--bg)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--saffron-pale)', color: 'var(--saffron)', borderRadius: 30, padding: '6px 16px', fontSize: 12, fontWeight: 600, marginBottom: 14, border: '1px solid rgba(255,107,0,0.2)' }}>
            🚀 विकास की गाथा
          </span>
          <h2 style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: 'clamp(22px, 5vw, 38px)', fontWeight: 800, marginBottom: 10 }}>
            सूर्यपुरा में <span style={{ color: 'var(--saffron)' }}>बदलाव की लहर</span>
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto' }}>
            हर क्षेत्र में प्रगति, हर घर में मुस्कान
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {vikasData.map((item, i) => <VikasCard key={item.id} item={item} index={i} />)}
        </div>
      </div>
    </section>
  )
}