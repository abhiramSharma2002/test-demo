import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function MobileMockup() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section style={{ background: '#EFEFEB', textAlign: 'center' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <span style={{ display: 'inline-flex', background: 'var(--saffron-pale)', color: 'var(--saffron)', borderRadius: 30, padding: '6px 16px', fontSize: 12, fontWeight: 600, marginBottom: 14, border: '1px solid rgba(255,107,0,0.2)' }}>
          📱 मोबाइल पर देखें
        </span>
        <h2 style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: 'clamp(22px, 5vw, 36px)', fontWeight: 800, marginBottom: 10 }}>
          जेब में <span style={{ color: 'var(--saffron)' }}>पूरा गाँव</span>
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 36 }}>हर Android और iOS पर एकदम परफेक्ट</p>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 16 }}
          style={{
            maxWidth: 260, margin: '0 auto',
            background: '#1A1A1A', borderRadius: 40, padding: '10px 10px 16px',
            boxShadow: '0 24px 64px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.06)',
          }}
        >
          {/* Notch */}
          <div style={{ width: 80, height: 20, background: '#1A1A1A', borderRadius: '0 0 14px 14px', margin: '0 auto 0', zIndex: 10, position: 'relative' }} />
          {/* Screen */}
          <div style={{ background: 'white', borderRadius: 32, overflow: 'hidden' }}>
            {/* Mini hero */}
            <div style={{ background: 'linear-gradient(135deg, #0D3B2E, #1A5C3A)', padding: '18px 14px', textAlign: 'center' }}>
              <div style={{ color: 'var(--gold-light)', fontSize: 13, fontWeight: 800 }}>☀️ सूर्यपुरा ग्राम पोर्टल</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 3 }}>हर घर तक विकास की रोशनी</div>
            </div>
            {/* Stats row */}
            <div style={{ display: 'flex', gap: 4, padding: '10px 10px 0' }}>
              {[['4.8K','परिवार'],['94%','जल'],['100%','बिजली']].map(([n,l]) => (
                <div key={l} style={{ flex: 1, background: 'var(--saffron-pale)', borderRadius: 8, padding: '8px 4px', textAlign: 'center' }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--saffron)' }}>{n}</div>
                  <div style={{ fontSize: 8, color: 'var(--text-muted)' }}>{l}</div>
                </div>
              ))}
            </div>
            {/* Cards */}
            <div style={{ padding: '10px 8px 0' }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8, paddingLeft: 4 }}>🌱 विकास कार्य</div>
              {[['🌾','किसान समृद्धि','78%'],['🏫','शिक्षा का उजाला','92%'],['🛣️','सड़क निर्माण','65%']].map(([e,t,p]) => (
                <div key={t} style={{ background: 'white', borderRadius: 10, padding: '9px 10px', marginBottom: 6, boxShadow: '0 1px 6px rgba(0,0,0,0.06)', border: '1px solid #EEE', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{e}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 10, fontWeight: 700 }}>{t}</div>
                    <div style={{ height: 3, background: '#EEE', borderRadius: 4, marginTop: 4 }}>
                      <div style={{ height: '100%', background: 'var(--saffron)', borderRadius: 4, width: p }} />
                    </div>
                  </div>
                  <span style={{ fontSize: 9, color: 'var(--saffron)', fontWeight: 700 }}>{p}</span>
                </div>
              ))}
            </div>
            {/* Bottom nav */}
            <div style={{ display: 'flex', borderTop: '1px solid #EEE', marginTop: 8 }}>
              {[['🏠','होम',true],['📋','योजना'],['📞','संपर्क'],['👤','मेरा']].map(([e,l,a]) => (
                <div key={l} style={{ flex: 1, padding: '8px 4px', textAlign: 'center', fontSize: 9, color: a ? 'var(--saffron)' : 'var(--text-muted)', fontWeight: a ? 700 : 400 }}>
                  <div style={{ fontSize: 16 }}>{e}</div>
                  {l}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}