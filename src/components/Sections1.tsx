import { useEffect, useRef } from 'react'

// ─── MARQUEE ─────────────────────────────────────────────────────────────────
const items = [
  'Social Media Marketing', 'SEO & Content Strategy', 'Pay-Per-Click Ads',
  'Branding & Creative', 'Web Design & Development', 'Influencer Marketing',
  'Email Marketing', 'Data-Driven Results',
]

export function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden border-y" style={{ padding: '1.6rem 0', background: 'rgba(43,168,160,0.025)', borderColor: 'rgba(43,168,160,0.1)' }}>
      <div className="flex gap-16 whitespace-nowrap" style={{ animation: 'marquee 28s linear infinite' }}>
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-5 flex-shrink-0">
            <div className="w-1 h-1 rounded-full" style={{ background: 'var(--teal)' }} />
            <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--text-muted)' }}>{item}</span>
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>
    </div>
  )
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
const features = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1.5L11.2 6.4L16.5 7.1L12.75 10.7L13.7 16L9 13.5L4.3 16L5.25 10.7L1.5 7.1L6.8 6.4L9 1.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>
    ),
    title: 'Certified Expertise',
    desc: 'Our team holds certifications across Google, Meta, and leading marketing platforms.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h12M9 3v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.2"/></svg>
    ),
    title: 'Data-Driven Approach',
    desc: 'Every decision is backed by analytics, ensuring your marketing budget delivers maximum ROI.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 14l4-4 3 3 5-7 2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    title: 'Measurable Results',
    desc: 'Monthly performance reports keep you fully updated on every campaign metric.',
  },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden" style={{ padding: '7rem 5vw', background: 'var(--dark-2)' }}>
      {/* Ambient glow */}
      <div className="absolute pointer-events-none" style={{ top: -200, right: -200, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(43,168,160,0.06) 0%, transparent 70%)' }} />

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image */}
        <div className="reveal relative">
          <div className="relative" style={{ paddingTop: '120%', overflow: 'hidden' }}>
            <div className="absolute z-10 pointer-events-none" style={{ top: -2, left: -2, right: 20, bottom: 20, border: '1px solid rgba(43,168,160,0.3)' }} />
            <div className="absolute z-10 pointer-events-none" style={{ top: 20, left: 20, right: -2, bottom: -2, border: '1px solid rgba(43,168,160,0.1)' }} />
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=80"
              alt="Media Minds team"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ filter: 'contrast(1.05) brightness(0.72) saturate(0.8)' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(19,35,32,0.65) 0%, transparent 50%)' }} />
          </div>
          {/* Badge */}
          <div className="absolute z-20" style={{ bottom: '-1.5rem', right: '-1.5rem', background: 'var(--teal)', padding: '1.5rem 1.8rem', textAlign: 'center' }}>
            <span className="font-display block" style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--charcoal)', lineHeight: 1 }}>2025</span>
            <span className="block text-[0.6rem] tracking-[0.12em] uppercase font-medium mt-1" style={{ color: 'rgba(11,21,19,0.65)' }}>Founded in UAE</span>
          </div>
        </div>

        {/* Content */}
        <div>
          <div className="reveal flex items-center gap-3 mb-4">
            <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
            <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>About Media Minds</span>
          </div>
          <h2 className="reveal reveal-delay-1 font-display mb-5" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1 }}>
            Full-Service Digital <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Agency</em> Based in UAE
          </h2>
          <p className="reveal reveal-delay-2 mb-8 leading-relaxed" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 300 }}>
            Media Minds is a full-service digital marketing agency based in the United Arab Emirates. Founded in 2025, we specialize in helping businesses enhance their online presence, drive qualified leads, and achieve measurable results through innovative and data-driven strategies.
          </p>

          <div className="flex flex-col gap-3">
            {features.map((f, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 2} flex items-start gap-4 p-4 transition-all duration-300`}
                style={{ border: '1px solid rgba(43,168,160,0.1)', background: 'rgba(43,168,160,0.03)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(43,168,160,0.28)'; e.currentTarget.style.background = 'rgba(43,168,160,0.06)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(43,168,160,0.1)'; e.currentTarget.style.background = 'rgba(43,168,160,0.03)' }}
              >
                <div className="w-9 h-9 flex-shrink-0 flex items-center justify-center" style={{ background: 'rgba(43,168,160,0.12)', color: 'var(--teal)' }}>
                  {f.icon}
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1" style={{ color: 'var(--cream)' }}>{f.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── SERVICES ────────────────────────────────────────────────────────────────
const services = [
  {
    num: '01', name: 'Social Media Marketing',
    desc: 'Strategic social campaigns that grow your audience, increase engagement, and build brand loyalty across all platforms.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><rect x="6" y="12" width="36" height="24" rx="3" stroke="currentColor" strokeWidth="1.5"/><circle cx="17" cy="24" r="5" stroke="currentColor" strokeWidth="1.5"/><path d="M26 20h10M26 24h8M26 28h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
  {
    num: '02', name: 'Search Engine Optimization',
    desc: 'Rank higher on Google with our proven SEO strategies that drive organic traffic and qualified leads.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><rect x="6" y="8" width="36" height="32" rx="2" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="26" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M29 31l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
  {
    num: '03', name: 'Branding & Creative Services',
    desc: 'Distinctive brand identities and creative assets that leave lasting impressions and communicate your values.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><path d="M8 38V20l16-10 16 10v18H8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><rect x="18" y="28" width="12" height="10" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  {
    num: '04', name: 'Pay-Per-Click Advertising',
    desc: 'Precision-targeted paid campaigns on Google, Meta, and more that convert clicks into customers efficiently.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><rect x="6" y="6" width="36" height="28" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M14 20l6-6 5 5 9-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  },
  {
    num: '05', name: 'Email Marketing',
    desc: 'Personalized email campaigns that nurture leads, drive conversions, and keep your audience engaged.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><rect x="6" y="10" width="36" height="28" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M6 18l18 12 18-12" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
  {
    num: '06', name: 'Influencer Marketing',
    desc: 'Connect with the right voices. We match your brand with influencers that resonate with your target audience.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="16" r="8" stroke="currentColor" strokeWidth="1.5"/><path d="M12 40c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
  {
    num: '07', name: 'Web Design & Development',
    desc: 'Beautiful, conversion-optimized websites built to represent your brand professionally and rank on search engines.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><rect x="4" y="8" width="40" height="28" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M4 16h40M16 8v8M32 8v8M16 42h16M24 36v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  },
  {
    num: '08', name: 'Content Marketing',
    desc: 'Compelling content strategies that educate, engage, and convert your audience at every stage of the funnel.',
    icon: <svg className="w-full h-full" viewBox="0 0 48 48" fill="none"><path d="M8 38l8-12 6 6 8-14 8 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="6" y="8" width="36" height="32" rx="2" stroke="currentColor" strokeWidth="1.5"/></svg>,
  },
]

export function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="services" style={{ padding: '7rem 5vw', background: 'var(--charcoal)' }}>
      {/* Header */}
      <div className="grid md:grid-cols-2 gap-8 items-end mb-14">
        <div>
          <div className="reveal flex items-center gap-3 mb-3">
            <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
            <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>What We Do</span>
          </div>
          <h2 className="reveal reveal-delay-1 font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1 }}>
            Professional <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Services</em>
          </h2>
        </div>
        <p className="reveal reveal-delay-2 leading-relaxed" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 300 }}>
          Comprehensive digital marketing solutions across various channels, designed to drive growth, increase engagement, and improve ROI for businesses of all sizes.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(43,168,160,0.1)', border: '1px solid rgba(43,168,160,0.1)' }}>
        {services.map((s, i) => (
          <div
            key={s.num}
            className={`reveal reveal-delay-${(i % 4) + 1} group relative p-8 transition-all duration-400`}
            style={{ background: 'var(--dark)', overflow: 'hidden' }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(43,168,160,0.055)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--dark)'}
          >
            {/* Bottom bar reveal */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 transition-transform duration-400 scale-x-0 group-hover:scale-x-100 origin-left" style={{ background: 'var(--teal)' }} />

            <div className="font-display text-xs tracking-[0.1em] mb-5 opacity-60" style={{ color: 'var(--teal)' }}>{s.num}</div>
            <div className="w-11 h-11 mb-5 opacity-80 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--teal)' }}>
              {s.icon}
            </div>
            <h3 className="text-sm font-medium tracking-wide mb-3" style={{ color: 'var(--cream)' }}>{s.name}</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{s.desc}</p>
            <a
              href="https://www.mediaminds.ae/services"
              className="inline-flex items-center gap-1.5 mt-5 text-[0.68rem] tracking-[0.12em] uppercase transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"
              style={{ color: 'var(--teal)' }}
            >
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
