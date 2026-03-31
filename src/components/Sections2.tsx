import { useEffect, useRef, useState } from 'react'

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────
function Counter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const dur = 1800
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min((now - t0) / dur, 1)
          setVal(Math.floor((1 - Math.pow(1 - p, 3)) * target))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        obs.disconnect()
      }
    }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{val}{suffix}</span>
}

// ─── STATS BAND ──────────────────────────────────────────────────────────────
const stats = [
  { num: 100, suffix: '+', label: 'Campaigns Launched' },
  { num: 50, suffix: '+', label: 'Happy Clients' },
  { num: 8, suffix: '', label: 'Core Services' },
  { num: 98, suffix: '%', label: 'Client Satisfaction' },
]

export function StatsBand() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(43,168,160,0.2)' }}>
      {stats.map((s, i) => (
        <div key={i} className="flex flex-col items-center justify-center py-12 px-6 text-center" style={{ background: 'var(--teal)' }}>
          <div className="font-display mb-1" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 300, color: 'var(--charcoal)', lineHeight: 1 }}>
            <Counter target={s.num} suffix={s.suffix} />
          </div>
          <div className="text-[0.65rem] tracking-[0.16em] uppercase font-medium mt-1" style={{ color: 'rgba(11,21,19,0.6)' }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}

// ─── PROCESS ────────────────────────────────────────────────────────────────
const steps = [
  { num: '01', title: 'Discovery & Analysis', desc: 'We deep dive into your business, competitors, and audience to understand exactly what drives your growth.' },
  { num: '02', title: 'Custom Strategy', desc: 'We craft a bespoke marketing strategy tailored to your goals, budget, and unique market position.' },
  { num: '03', title: 'Precision Execution', desc: 'Our specialists deploy campaigns with meticulous attention to detail across all chosen channels.' },
  { num: '04', title: 'Optimize & Report', desc: 'We monitor, test, and continuously optimize performance while keeping you informed with monthly reports.' },
]

export function Process() {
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
    <section ref={sectionRef} id="process" className="relative overflow-hidden" style={{ padding: '7rem 5vw', background: 'linear-gradient(170deg, var(--dark-2) 0%, var(--charcoal) 100%)' }}>
      {/* Ghost text */}
      <div className="absolute font-display pointer-events-none" style={{
        right: '-2rem', top: '50%', transform: 'translateY(-50%) rotate(90deg)',
        fontSize: 'clamp(4rem, 10vw, 9rem)', fontWeight: 300,
        color: 'rgba(43,168,160,0.03)', letterSpacing: '0.3em', whiteSpace: 'nowrap',
      }}>PROCESS</div>

      {/* Header */}
      <div className="text-center mb-16">
        <div className="reveal flex items-center justify-center gap-3 mb-3">
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
          <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>How We Work</span>
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
        </div>
        <h2 className="reveal reveal-delay-1 font-display mb-3" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: 'var(--cream)' }}>
          Our <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Process</em>
        </h2>
        <p className="reveal reveal-delay-2 mx-auto" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: 480, fontWeight: 300, lineHeight: 1.8 }}>
          A data-driven process from discovery to optimization — ensuring every campaign delivers on your goals.
        </p>
      </div>

      {/* Steps */}
      <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
        {/* Connector (desktop) */}
        <div className="hidden lg:block absolute top-11 pointer-events-none"
          style={{ left: 'calc(12.5% + 2.5rem)', right: 'calc(12.5% + 2.5rem)', height: 1, background: 'linear-gradient(to right, transparent, rgba(43,168,160,0.25), transparent)' }} />

        {steps.map((step, i) => (
          <div key={i} className={`reveal reveal-delay-${i + 1} group flex flex-col items-center text-center px-6`}>
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-7 font-display transition-all duration-400 relative z-10"
              style={{
                border: '1px solid rgba(43,168,160,0.28)',
                fontSize: '1.5rem', fontWeight: 300, color: 'var(--teal)',
                background: 'var(--dark-2)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(43,168,160,0.1)'; e.currentTarget.style.borderColor = 'var(--teal)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--dark-2)'; e.currentTarget.style.borderColor = 'rgba(43,168,160,0.28)' }}
            >
              {step.num}
            </div>
            <h3 className="text-sm font-medium mb-3" style={{ color: 'var(--cream)' }}>{step.title}</h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── TRUSTED BY ──────────────────────────────────────────────────────────────
const brands = ['Al Futtaim Group', 'Emaar Properties', 'Nakheel', 'DAMAC Group', 'Dubai Holdings', 'Majid Al Futtaim']

export function TrustedBy() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="text-center" style={{ padding: '5rem 5vw', background: 'var(--dark)' }}>
      <div className="reveal text-[0.65rem] tracking-[0.24em] uppercase mb-10" style={{ color: 'var(--text-muted)' }}>
        Trusted by brands across the UAE and beyond
      </div>
      <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-14">
        {brands.map((brand, i) => (
          <div
            key={brand}
            className={`reveal reveal-delay-${Math.min(i + 1, 5)} font-display text-lg lg:text-xl font-light tracking-wide transition-colors duration-300 cursor-default`}
            style={{ color: 'rgba(240,244,243,0.2)', letterSpacing: '0.06em' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(240,244,243,0.65)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(240,244,243,0.2)'}
          >
            {brand}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── REVIEWS ─────────────────────────────────────────────────────────────────
const reviews = [
  {
    text: 'Media Minds completely transformed our social media presence. Within three months, our engagement tripled and we saw a 40% increase in qualified leads. The team is professional, responsive, and genuinely invested in our growth.',
    author: 'Ahmed Al Rashidi',
    role: 'CEO, Dubai Luxury Properties',
    avatar: 'A',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&q=80',
  },
  {
    text: 'The PPC campaigns delivered an incredible ROI from day one. They truly understand the UAE market and know how to reach the right audience. Our cost-per-lead dropped by over 50% in the first campaign.',
    author: 'Sara El Hassan',
    role: 'Marketing Director, Falcon Group',
    avatar: 'S',
    img: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=120&q=80',
  },
  {
    text: 'From branding to SEO to web development — Media Minds handled everything seamlessly. Our new website ranks on page one for our top keywords and the design perfectly reflects our brand identity.',
    author: 'Khaled Ibrahim',
    role: 'Founder, Oasis Wellness Centre',
    avatar: 'K',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&q=80',
  },
]

export function Reviews() {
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
    <section ref={sectionRef} id="results" className="relative overflow-hidden" style={{ padding: '7rem 5vw', background: 'var(--dark-2)' }}>
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(43,168,160,0.35), transparent)' }} />

      {/* Header */}
      <div className="text-center mb-14">
        <div className="reveal flex items-center justify-center gap-3 mb-3">
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
          <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>Client Reviews</span>
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
        </div>
        <h2 className="reveal reveal-delay-1 font-display mb-3" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: 'var(--cream)' }}>
          What Our Clients <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Say</em>
        </h2>
        <p className="reveal reveal-delay-2 mx-auto" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', maxWidth: 500, fontWeight: 300 }}>
          Real results, real relationships. Here's what businesses across the UAE say about working with Media Minds.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-5">
        {reviews.map((r, i) => (
          <div
            key={i}
            className={`reveal reveal-delay-${i + 1} relative p-7 transition-all duration-400`}
            style={{ border: '1px solid rgba(43,168,160,0.1)', background: 'rgba(43,168,160,0.025)' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(43,168,160,0.28)'; e.currentTarget.style.background = 'rgba(43,168,160,0.055)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(43,168,160,0.1)'; e.currentTarget.style.background = 'rgba(43,168,160,0.025)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            {/* Decorative quote */}
            <div className="absolute font-display opacity-20" style={{ top: '1.2rem', right: '1.5rem', fontSize: '3.5rem', color: 'var(--teal)', lineHeight: 1 }}>"</div>

            {/* Stars */}
            <div className="flex gap-1 mb-4">
              {Array(5).fill(0).map((_, j) => (
                <span key={j} style={{ color: 'var(--gold)', fontSize: '0.8rem' }}>★</span>
              ))}
            </div>

            <p className="text-sm leading-relaxed mb-6 italic" style={{ color: 'var(--silver-light)', fontWeight: 300 }}>"{r.text}"</p>

            <div className="flex items-center gap-3">
              <img
                src={r.img}
                alt={r.author}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                style={{ border: '1px solid rgba(43,168,160,0.25)' }}
              />
              <div>
                <h5 className="text-xs font-medium" style={{ color: 'var(--cream)' }}>{r.author}</h5>
                <p className="text-[0.7rem] mt-0.5" style={{ color: 'var(--text-muted)' }}>{r.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
