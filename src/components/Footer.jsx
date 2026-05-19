import { motion } from 'framer-motion'

const Tricolor = () => (
  <span style={{ display: 'inline-flex', height: 6, width: 36, borderRadius: 4, overflow: 'hidden', verticalAlign: 'middle', margin: '0 6px' }}>
    <span style={{ flex: 1, background: 'var(--saffron)' }} />
    <span style={{ flex: 1, background: 'white' }} />
    <span style={{ flex: 1, background: 'var(--green)' }} />
  </span>
)

export default function Footer() {
  return (
    <>
      {/* WhatsApp FAB */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        animate2={{ scale: [1, 1.08, 1] }}
        onClick={() => alert('WhatsApp: +91-XXXXXXXXXX\nसोमवार–शनिवार उपलब्ध 🙏')}
        style={{
          position: 'fixed', bottom: 24, right: 20, zIndex: 999,
          width: 56, height: 56, borderRadius: '50%',
          background: '#25D366', color: 'white', border: 'none', cursor: 'pointer',
          fontSize: 26, boxShadow: '0 4px 16px rgba(37,211,102,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        aria-label="WhatsApp पर संपर्क"
      >💬</motion.button>

      {/* Footer */}
      <footer style={{ background: '#0D1A0F', color: 'rgba(255,255,255,0.5)', padding: '40px 20px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 28, marginBottom: 30 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--saffron), var(--gold))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>☀️</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--gold-light)' }}>सूर्यपुरा ग्राम पोर्टल</div>
              </div>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
                ग्राम पंचायत सूर्यपुरा, ब्लॉक रामनगर, जिला लखनऊ, उ.प्र. — 226001
              </p>
            </div>
            {[
              { heading: 'त्वरित लिंक', links: [['विकास कार्य','#vikas'],['योजनाएं','#yojana'],['समाचार','#posts'],['संपर्क','#sampark']] },
              { heading: 'सेवाएं', links: [['जन्म प्रमाण पत्र','#'],['निवास प्रमाण पत्र','#'],['आय प्रमाण पत्र','#'],['RTI आवेदन','#']] },
            ].map(col => (
              <div key={col.heading}>
                <h4 style={{ color: 'white', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>{col.heading}</h4>
                {col.links.map(([label, href]) => (
                  <a key={label} href={href} style={{ display: 'block', fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', marginBottom: 7, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--saffron)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
                  >{label}</a>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20, textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.25)' }}>
            <div><Tricolor />जय हिंद · जय भारत · जय किसान<Tricolor /></div>
            <div style={{ marginTop: 8 }}>© 2024 ग्राम पंचायत सूर्यपुरा | Digital India | यह एक Demo Portal है</div>
          </div>
        </div>
      </footer>
    </>
  )
}