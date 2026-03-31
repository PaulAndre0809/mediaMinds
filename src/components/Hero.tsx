import { motion } from 'motion/react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ padding: '0 5vw' }}>
      <div className="absolute inset-0" style={{
        background: `radial-gradient(ellipse 75% 65% at 65% 50%, rgba(43,168,160,0.07) 0%, transparent 68%),
          radial-gradient(ellipse 40% 50% at 15% 75%, rgba(43,168,160,0.04) 0%, transparent 65%),
          linear-gradient(170deg, #0b1513 0%, #0e1e1c 55%, #0a1614 100%)`
      }} />
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(rgba(43,168,160,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(43,168,160,0.04) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 25%, transparent 78%)',
      }} />
      {[15, 50, 85].map((left, i) => (
        <div key={i} className="absolute top-0 w-px h-full animate-line-pulse"
          style={{ left: `${left}%`, background: 'linear-gradient(to bottom, transparent, rgba(43,168,160,0.18), transparent)', animationDelay: `${i * 2}s` }} />
      ))}

      <div className="relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-screen py-32 lg:py-0">

          <motion.div initial={{ opacity: 0, y: 42 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="max-w-2xl">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-px" style={{ background: 'var(--teal)' }} />
              <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>Digital Marketing Agency — UAE</span>
            </div>
            <h1 className="font-display mb-6" style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)', fontWeight: 300, lineHeight: 1.04, color: 'var(--cream)' }}>
              Transform Your<br />Brand's <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Digital</em><br />Presence
            </h1>
            <p className="mb-8 leading-relaxed max-w-md" style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 300 }}>
              Media Minds leverages creativity, certified expertise, and advanced tools to drive measurable results. Let's transform your brand's digital journey together.
            </p>
            <div className="flex flex-wrap gap-2 mb-9">
              {['UAE Market Experts', 'Google Certified', 'Meta Partners', 'Data-Driven'].map((tag) => (
                <span key={tag} className="text-[0.62rem] tracking-[0.08em] px-3 py-1.5 uppercase font-medium"
                  style={{ background: 'rgba(43,168,160,0.07)', border: '1px solid rgba(43,168,160,0.2)', color: 'var(--text-mid)' }}>{tag}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 items-center">
              <a href="#services" className="flex items-center gap-2 px-7 py-3.5 text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-300"
                style={{ background: 'var(--teal)', color: 'var(--charcoal)' }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 40px rgba(43,168,160,0.4)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}>
                Our Services
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h12M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
              </a>
              <a href="https://www.mediaminds.ae/contact-use22d5a8a" className="flex items-center gap-2 text-xs tracking-[0.12em] uppercase transition-colors duration-300"
                style={{ color: 'var(--silver-light)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--teal)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--silver-light)'}>
                Connect with us
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5h14M11 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} className="relative hidden lg:block">
            <div className="relative" style={{ paddingTop: '115%' }}>
              <div className="absolute z-10 pointer-events-none" style={{ top: -2, left: -2, right: 20, bottom: 20, border: '1px solid rgba(43,168,160,0.3)' }} />
              <div className="absolute z-10 pointer-events-none" style={{ top: 20, left: 20, right: -2, bottom: -2, border: '1px solid rgba(43,168,160,0.1)' }} />
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80" alt="Media Minds team"
                className="absolute inset-0 w-full h-full object-cover" style={{ filter: 'contrast(1.05) brightness(0.75) saturate(0.85)' }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(11,21,19,0.5) 0%, transparent 50%), linear-gradient(to top, rgba(11,21,19,0.6) 0%, transparent 45%)' }} />
              {[
                { label: 'UAE-Based', style: { top: '8%', left: '-12%' }, anim: 'animate-float-1' },
                { label: 'Full-Service', style: { top: '28%', right: '-10%' }, anim: 'animate-float-2' },
                { label: 'Data-Driven', style: { bottom: '14%', left: '-10%' }, anim: 'animate-float-3' },
              ].map(({ label, style, anim }) => (
                <div key={label} className={`absolute z-20 ${anim}`} style={style}>
                  <div className="px-4 py-2.5 text-[0.62rem] tracking-[0.18em] uppercase font-medium"
                    style={{ background: 'rgba(11,21,19,0.88)', border: '1px solid rgba(43,168,160,0.4)', color: 'var(--teal)', backdropFilter: 'blur(12px)' }}>{label}</div>
                </div>
              ))}
              <div className="absolute z-20" style={{ bottom: '-1.5rem', right: '-1rem', background: 'var(--teal)', padding: '1.4rem 1.8rem', textAlign: 'center' }}>
                <div className="font-display" style={{ fontSize: '2.4rem', fontWeight: 300, color: 'var(--charcoal)', lineHeight: 1 }}>50+</div>
                <div className="text-[0.6rem] tracking-[0.15em] uppercase font-medium mt-1" style={{ color: 'rgba(11,21,19,0.65)' }}>Happy Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div className="absolute right-[5vw] bottom-[10vh] z-10 hidden xl:flex flex-col gap-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9 }}>
        {[{ num: '100+', label: 'Campaigns Launched' }, { num: '8', label: 'Core Services' }].map((s) => (
          <div key={s.num} className="text-right">
            <div className="font-display" style={{ fontSize: '2.6rem', fontWeight: 300, color: 'var(--teal)', lineHeight: 1 }}>{s.num}</div>
            <div className="text-[0.65rem] tracking-[0.16em] uppercase mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </motion.div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
        <span className="text-[0.62rem] tracking-[0.18em] uppercase" style={{ color: 'var(--text-muted)' }}>Scroll</span>
        <div className="w-px h-12 animate-scroll-line" style={{ background: 'linear-gradient(to bottom, var(--teal), transparent)' }} />
      </motion.div>
    </section>
  )
}