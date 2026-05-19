import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const posts = [
  {
    platform: '𝕏',
    platformColor: '#000',
    headerBg: 'linear-gradient(135deg, #e8f5e9, #f1f8e9)',
    avatarBg: 'linear-gradient(135deg, #2E7D32, #388E3C)',
    avatarInitial: 'सू',
    name: 'सूर्यपुरा पंचायत',
    handle: '@GramPanchayat',
    verified: true,
    // Gradient banner instead of image
    bannerBg: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #388E3C 100%)',
    bannerEmoji: '🌾',
    bannerTitle: 'किसान गौरव योजना',
    bannerSubtitle: 'ड्रिप सिंचाई वितरण',
    bannerTag: '50 नई प्रणालियां',
    bannerTagColor: '#A5D6A7',
    text: "🌱 आज 'किसान गौरव योजना' के तहत 50 नई ड्रिप सिंचाई प्रणालियों का वितरण किया गया। जल संरक्षण ही हमारा भविष्य है!",
    tags: ['#SuryapuraRising', '#ModernFarmer', '#जलसंरक्षण'],
    likes: '2.4K', comments: '120', shares: '89',
    time: '2 घंटे पहले',
  },
  {
    platform: '📘',
    platformColor: '#1877F2',
    headerBg: 'linear-gradient(135deg, #e3f2fd, #e8f5e9)',
    avatarBg: 'linear-gradient(135deg, #1565C0, #1976D2)',
    avatarInitial: 'शि',
    name: 'शिक्षा दूत सूर्यपुरा',
    handle: '@DigitalEducation',
    verified: true,
    bannerBg: 'linear-gradient(135deg, #0D47A1 0%, #1565C0 50%, #1976D2 100%)',
    bannerEmoji: '🏫',
    bannerTitle: 'डिजिटल क्लासरूम',
    bannerSubtitle: '100 टैबलेट वितरित',
    bannerTag: 'Smart School 2024',
    bannerTagColor: '#90CAF9',
    text: '📚 सूर्यपुरा प्राथमिक विद्यालय में आज डिजिटल क्लासरूम का शुभारंभ! 100 टैबलेट वितरित। हमारे बच्चे अब दुनिया से जुड़ेंगे! 🌍✨',
    tags: ['#डिजिटलशिक्षा', '#SmartVillage', '#बेटाबेटीपढ़ाओ'],
    likes: '3.1K', comments: '210', shares: '340',
    time: 'कल',
  },
]

export default function SocialPosts() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="posts" style={{ background: '#F2F2EE' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--saffron-pale)', color: 'var(--saffron)',
              borderRadius: 30, padding: '6px 16px', fontSize: 12, fontWeight: 600,
              marginBottom: 14, border: '1px solid rgba(255,107,0,0.2)',
            }}
          >
            📣 सोशल मीडिया पर सूर्यपुरा
          </motion.span>
          <h2 style={{
            fontFamily: "'Tiro Devanagari Hindi', serif",
            fontSize: 'clamp(22px, 5vw, 36px)', fontWeight: 800, marginBottom: 8,
          }}>
            गाँव की <span style={{ color: 'var(--saffron)' }}>गूँज</span>
          </h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            सोशल मीडिया पर हमारी साझा उपलब्धियाँ
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={ref}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 22,
          }}
        >
          {posts.map((p, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, type: 'spring', stiffness: 80, damping: 16 }}
              whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(0,0,0,0.14)' }}
              whileTap={{ scale: 0.985 }}
              style={{
                borderRadius: 20, overflow: 'hidden',
                background: 'white',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              {/* Card Header */}
              <div style={{
                background: p.headerBg,
                padding: '14px 16px',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                {/* Avatar circle with initial */}
                <div style={{
                  width: 42, height: 42, borderRadius: '50%',
                  background: p.avatarBg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontWeight: 800, fontSize: 14, flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                }}>
                  {p.avatarInitial}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{p.name}</span>
                    {p.verified && (
                      <span style={{ fontSize: 13 }}>✅</span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.handle} · {p.time}</div>
                </div>
                {/* Platform icon */}
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'white', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 16,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                }}>
                  {p.platform}
                </div>
              </div>

              {/* Banner (no image, gradient instead) */}
              <div style={{
                background: p.bannerBg,
                height: 170,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                padding: '0 20px', textAlign: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                {/* Decorative circle */}
                <div style={{
                  position: 'absolute', top: -30, right: -30,
                  width: 120, height: 120, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                }} />
                <div style={{
                  position: 'absolute', bottom: -20, left: -20,
                  width: 100, height: 100, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.04)',
                }} />

                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 1 }}
                  style={{ fontSize: 46, marginBottom: 8, position: 'relative', zIndex: 1 }}
                >
                  {p.bannerEmoji}
                </motion.div>
                <div style={{
                  color: 'white', fontSize: 15, fontWeight: 800,
                  marginBottom: 4, position: 'relative', zIndex: 1,
                }}>
                  {p.bannerTitle}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, marginBottom: 10, position: 'relative', zIndex: 1 }}>
                  {p.bannerSubtitle}
                </div>
                <span style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: `1px solid ${p.bannerTagColor}40`,
                  color: p.bannerTagColor,
                  borderRadius: 20, padding: '3px 12px',
                  fontSize: 11, fontWeight: 600,
                  position: 'relative', zIndex: 1,
                }}>
                  {p.bannerTag}
                </span>
              </div>

              {/* Post body */}
              <div style={{ padding: '16px 18px' }}>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--text)', marginBottom: 10 }}>
                  {p.text}
                </p>
                {/* Hashtags */}
                <div style={{ marginBottom: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: 12, color: 'var(--sky)', fontWeight: 500,
                      background: '#E3F2FD', borderRadius: 20, padding: '2px 10px',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
                {/* Actions */}
                <div style={{
                  display: 'flex', gap: 20,
                  borderTop: '1px solid #F0F0F0', paddingTop: 12,
                }}>
                  {[
                    { icon: '❤️', count: p.likes },
                    { icon: '💬', count: p.comments },
                    { icon: '↗️', count: p.shares },
                  ].map(action => (
                    <motion.button
                      key={action.icon}
                      whileTap={{ scale: 0.9 }}
                      style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: 5,
                        fontSize: 13, color: 'var(--text-muted)',
                        fontFamily: "'Noto Sans Devanagari', sans-serif",
                        padding: '4px 0', minHeight: 'auto',
                      }}
                    >
                      <span>{action.icon}</span>
                      <span style={{ fontWeight: 500 }}>{action.count}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}