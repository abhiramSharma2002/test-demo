import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const posts = [
  {
    platform: '𝕏',
    platformBg: '#E8F5E9',
    avatarEmoji: '🌾',
    name: 'सूर्यपुरा पंचायत',
    handle: '@suryapura_panchayat · अभी',
    imgBg: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
    imgEmoji: '🌾',
    imgTitle: 'किसान समृद्धि अभियान',
    text: '🎉 खुशखबरी! सूर्यपुरा के 380 किसानों को PM फसल बीमा योजना के तहत ₹12,000 प्रति एकड़ मुआवजा मिला। आवेदन करें और लाभ उठाएं! 🙏',
    tags: ['#किसानसम्मान', '#सूर्यपुरा', '#PMफसलबीमा'],
    likes: '1.2K', shares: '456', comments: '89',
  },
  {
    platform: '📸',
    platformBg: '#E3F2FD',
    avatarEmoji: '🏫',
    name: 'ग्राम विकास दूत',
    handle: '@ramprataap_vikas · 2 घंटे पहले',
    imgBg: 'linear-gradient(135deg, #1565C0, #0D47A1)',
    imgEmoji: '🏫',
    imgTitle: 'डिजिटल क्लासरूम लॉन्च',
    text: '📚 आज सूर्यपुरा प्राथमिक विद्यालय में डिजिटल क्लासरूम का उद्घाटन। 100 टैबलेट वितरित किए गए! 🌍✨',
    tags: ['#डिजिटलशिक्षा', '#बेटाबेटीपढ़ाओ', '#SmartVillage'],
    likes: '2.8K', shares: '920', comments: '145',
  },
]

export default function SocialPosts() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section style={{ background: '#F5F5F0' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span style={{ display: 'inline-flex', background: 'var(--saffron-pale)', color: 'var(--saffron)', borderRadius: 30, padding: '6px 16px', fontSize: 12, fontWeight: 600, marginBottom: 14, border: '1px solid rgba(255,107,0,0.2)' }}>
            📣 सोशल मीडिया
          </span>
          <h2 style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: 'clamp(22px, 5vw, 36px)', fontWeight: 800 }}>
            गाँव की <span style={{ color: 'var(--saffron)' }}>आवाज़</span>
          </h2>
        </div>
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {posts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 80 }}
              whileHover={{ y: -5, boxShadow: 'var(--shadow-hover)' }}
              whileTap={{ scale: 0.98 }}
              style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow)', background: 'white' }}
            >
              <div style={{ padding: '14px 16px', background: p.platformBg, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{p.avatarEmoji}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.handle}</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 18 }}>{p.platform}</div>
              </div>
              <div style={{ background: p.imgBg, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 48 }}>{p.imgEmoji}</div>
                <div style={{ color: 'white', fontSize: 12, fontWeight: 700 }}>{p.imgTitle}</div>
              </div>
              <div style={{ padding: '14px 16px' }}>
                <p style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 10 }}>{p.text}</p>
                <div style={{ marginBottom: 10 }}>
                  {p.tags.map(t => <span key={t} style={{ fontSize: 12, color: 'var(--sky)', marginRight: 6 }}>{t}</span>)}
                </div>
                <div style={{ display: 'flex', gap: 14, borderTop: '1px solid #F0F0F0', paddingTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span>❤️ {p.likes}</span>
                  <span>🔁 {p.shares}</span>
                  <span>💬 {p.comments}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}