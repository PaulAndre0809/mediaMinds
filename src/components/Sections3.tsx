import { useEffect, useRef, useState } from 'react'

// ─── PHOTO STRIP ─────────────────────────────────────────────────────────────
const photos = [
  { src: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=700&q=80', label: 'Social Strategy' },
  { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80', label: 'Paid Campaigns' },
  { src: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=700&q=80', label: 'Content Creation' },
  { src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80', label: 'Analytics & Data' },
]

export function PhotoStrip() {
  const sectionRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={sectionRef} style={{ padding: '5rem 5vw', background: 'var(--charcoal)' }}>
      <div className="reveal text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
          <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>The Work Behind the Numbers</span>
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {photos.map(({ src, label }, i) => (
          <div
            key={i}
            className={`reveal reveal-delay-${i + 1} group relative overflow-hidden`}
            style={{ paddingTop: i % 2 === 0 ? '72%' : '88%' }}
          >
            <img
              src={src}
              alt={label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ filter: 'grayscale(25%) contrast(1.05) brightness(0.72)' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(11,21,19,0.75) 0%, transparent 55%)' }} />
            <div className="absolute bottom-3 left-3 text-[0.62rem] tracking-[0.18em] uppercase" style={{ color: 'var(--teal)' }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: 'How does Media Minds approach client projects?',
    a: 'We use a data-driven process: we analyze your needs, build a custom strategy, execute it precisely, and optimize based on performance. This ensures innovative, goal-focused solutions for every client.',
  },
  {
    q: 'How does Media Minds measure campaign success?',
    a: 'We monitor key metrics like website traffic, conversions, social media engagement, and ROI to evaluate success. Our monthly reports keep you updated on every important metric.',
  },
  {
    q: 'Which industries do you specialize in?',
    a: 'We work with clients across real estate, retail, hospitality, healthcare, and professional services — adapting strategies to the unique competitive landscape of each industry.',
  },
  {
    q: 'How long before I see results?',
    a: 'Paid campaigns can show results within days, while SEO and content strategies typically build momentum over 3–6 months. We set clear, realistic timelines during onboarding.',
  },
  {
    q: 'Do you offer packages or custom pricing?',
    a: 'We offer both flexible packages and fully custom engagements. We\'ll design a plan that fits your specific goals and budget — reach out and we\'ll discuss the best approach.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState(0)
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
    <section ref={sectionRef} id="faq" style={{ padding: '7rem 5vw', background: 'var(--charcoal)' }}>
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
        {/* Left */}
        <div>
          <div className="reveal flex items-center gap-3 mb-3">
            <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
            <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>FAQs</span>
          </div>
          <h2 className="reveal reveal-delay-1 font-display mb-8" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.1 }}>
            Let Us Elevate Your <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Digital</em> Success
          </h2>

          <div className="reveal reveal-delay-2 flex flex-col">
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid rgba(43,168,160,0.1)', overflow: 'hidden' }}>
                <button
                  type="button"
                  className="w-full flex items-center justify-between gap-4 text-left transition-colors duration-300"
                  aria-expanded={open === i}
                  aria-controls={`faq-panel-${i}`}
                  style={{ padding: '1.3rem 0', fontSize: '0.88rem', color: open === i ? 'var(--teal)' : 'var(--cream)', background: 'none', border: 'none', fontFamily: "'DM Sans', sans-serif" }}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span>{faq.q}</span>
                  <span
                    className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-sm transition-all duration-400"
                    style={{
                      border: '1px solid rgba(43,168,160,0.3)',
                      transform: open === i ? 'rotate(45deg)' : 'none',
                      background: open === i ? 'var(--teal)' : 'transparent',
                    }}
                  >
                    <span style={{ color: open === i ? 'var(--charcoal)' : 'var(--teal)' }}>+</span>
                  </span>
                </button>
                <div id={`faq-panel-${i}`} style={{
                  maxHeight: open === i ? '160px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.48s cubic-bezier(0.22,1,0.36,1)',
                  fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.8,
                  paddingBottom: open === i ? '1.2rem' : '0',
                }}>
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA block */}
        <div className="reveal reveal-delay-2 p-9" style={{ background: 'linear-gradient(135deg, rgba(43,168,160,0.08) 0%, rgba(43,168,160,0.02) 100%)', border: '1px solid rgba(43,168,160,0.15)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
            <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>You have a vision</span>
          </div>
          <h3 className="font-display mb-4" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 300, color: 'var(--cream)', lineHeight: 1.15 }}>
            We Have the Expertise to Make It a <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Reality</em>
          </h3>
          <p className="mb-8 leading-relaxed" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 300 }}>
            Whether you're starting from scratch or scaling an existing brand, our team is ready to build a strategy that moves the needle. Let's start the conversation today.
          </p>

          {/* Stock photo */}
          <div className="mb-7 overflow-hidden" style={{ height: '180px' }}>
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80"
              alt="Strategy session"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.6) saturate(0.7)' }}
            />
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="https://www.mediaminds.ae/contact-use22d5a8a"
              className="flex items-center justify-center gap-2 py-3.5 text-xs tracking-[0.12em] uppercase font-semibold transition-all duration-300"
              style={{ background: 'var(--teal)', color: 'var(--charcoal)' }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 30px rgba(43,168,160,0.35)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Connect with Us →
            </a>
            <a
              href="tel:+971-50-253-8369"
              className="flex items-center gap-2 py-2 text-xs tracking-[0.1em] transition-colors duration-300"
              style={{ color: 'var(--silver-light)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--teal)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--silver-light)'}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12.6 9.4l-2.2-.3-1 1c-1.8-.9-3.6-2.7-4.5-4.5l1-1L5.6 2.4C4.1 2.1 3 3.2 3 4.5 3 9 6 12 10.5 12c1.3 0 2.4-1.1 2.1-2.6z" stroke="currentColor" strokeWidth="1.1"/></svg>
              +971 50 253 8369
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CTA ─────────────────────────────────────────────────────────────────────
export function CTA() {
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
    <section ref={sectionRef} className="relative overflow-hidden text-center" style={{ padding: '8rem 5vw', background: 'var(--dark-2)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(43,168,160,0.07) 0%, transparent 68%)' }} />

      <div className="relative z-10">
        <div className="reveal flex items-center justify-center gap-3 mb-4">
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
          <span className="text-[0.68rem] tracking-[0.22em] uppercase font-medium" style={{ color: 'var(--teal)' }}>Ready to grow?</span>
          <div className="w-7 h-px" style={{ background: 'var(--teal)' }} />
        </div>
        <h2 className="reveal reveal-delay-1 font-display mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', fontWeight: 300, color: 'var(--cream)' }}>
          Don't Miss a <em style={{ fontStyle: 'italic', color: 'var(--teal)' }}>Thing</em>
        </h2>
        <p className="reveal reveal-delay-2 mx-auto mb-10" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: 480, lineHeight: 1.8, fontWeight: 300 }}>
          We promise to only send you the good stuff. No spam — just insights, strategies, and opportunities that matter for your brand.
        </p>

        <div className="reveal reveal-delay-3 flex max-w-sm mx-auto mb-8">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 px-4 py-3 text-sm outline-none"
            style={{ background: 'rgba(43,168,160,0.06)', border: '1px solid rgba(43,168,160,0.18)', borderRight: 'none', color: 'var(--cream)', fontFamily: "'DM Sans', sans-serif" }}
          />
          <button
            type="button"
            className="px-5 py-3 text-xs tracking-[0.1em] uppercase font-medium transition-colors duration-300"
            style={{ background: 'var(--teal)', color: 'var(--charcoal)', border: 'none', fontFamily: "'DM Sans', sans-serif" }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--teal-light)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--teal)'}
          >
            Subscribe
          </button>
        </div>

        <a href="tel:+971-50-253-8369" className="reveal reveal-delay-4 font-display block mb-3 transition-opacity duration-300 hover:opacity-70"
          style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: 'var(--teal)', textDecoration: 'none' }}>
          +971 50 253 8369
        </a>
        <p className="reveal reveal-delay-5 text-[0.68rem] tracking-[0.12em] uppercase" style={{ color: 'var(--text-muted)' }}>
          management@mediaminds.ae · United Arab Emirates
        </p>
      </div>
    </section>
  )
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer style={{ background: '#060e0c', padding: '5rem 5vw 2rem', borderTop: '1px solid rgba(43,168,160,0.1)' }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div>
          <img src="https://lirp.cdn-website.com/1fc9b044/dms3rep/multi/opt/MediaMindsTGLSOG-404w.png" alt="Media Minds UAE" className="h-10 mb-5" />
          <p className="text-xs leading-relaxed mb-6" style={{ color: 'var(--text-muted)', maxWidth: 240 }}>
            A full-service digital marketing agency based in the UAE, combining creativity, technology, and strategy to deliver outstanding results.
          </p>
          <div className="flex gap-2">
            {[
              { href: 'https://www.instagram.com/mediaminds.ae/', svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/></svg> },
              { href: 'https://www.facebook.com/profile.php?id=61573796573580', svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> },
              { href: 'tel:+971-50-253-8369', svg: <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M22 16.9v3a2 2 0 01-2.2 2A19.8 19.8 0 013 4.2 2 2 0 015 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 2.9a2 2 0 01-.5 2.1L9 9.9a16 16 0 006.1 6.1l1.2-1.2a2 2 0 012.1-.5c.9.3 1.9.6 2.9.7A2 2 0 0122 17z" stroke="currentColor" strokeWidth="1.5"/></svg> },
            ].map(({ href, svg }, i) => (
              <a key={i} href={href} className="w-8 h-8 flex items-center justify-center transition-all duration-300"
                style={{ border: '1px solid rgba(43,168,160,0.2)', color: 'var(--text-muted)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--teal)'; e.currentTarget.style.color = 'var(--teal)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(43,168,160,0.2)'; e.currentTarget.style.color = 'var(--text-muted)' }}>
                {svg}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-[0.65rem] tracking-[0.2em] uppercase font-medium mb-5" style={{ color: 'var(--teal)' }}>Navigation</h4>
          <ul className="flex flex-col gap-3">
            {[['Home', 'https://www.mediaminds.ae/'], ['About Us', 'https://www.mediaminds.ae/about'], ['Services', 'https://www.mediaminds.ae/services'], ['Contact Us', 'https://www.mediaminds.ae/contact-use22d5a8a']].map(([label, href]) => (
              <li key={label}><a href={href} className="text-xs transition-colors duration-300" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--cream)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>{label}</a></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[0.65rem] tracking-[0.2em] uppercase font-medium mb-5" style={{ color: 'var(--teal)' }}>Services</h4>
          <ul className="flex flex-col gap-3">
            {['Social Media Marketing', 'SEO', 'PPC Advertising', 'Branding & Creative', 'Web Design', 'Content Marketing'].map((s) => (
              <li key={s}><a href="https://www.mediaminds.ae/services" className="text-xs transition-colors duration-300" style={{ color: 'var(--text-muted)' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--cream)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>{s}</a></li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-[0.65rem] tracking-[0.2em] uppercase font-medium mb-5" style={{ color: 'var(--teal)' }}>Newsletter</h4>
          <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>Stay ahead with digital marketing insights and UAE market updates.</p>
          <div className="flex">
            <input type="email" placeholder="Your email" className="flex-1 px-3 py-2.5 text-xs outline-none" style={{ background: 'rgba(43,168,160,0.05)', border: '1px solid rgba(43,168,160,0.15)', borderRight: 'none', color: 'var(--cream)', fontFamily: "'DM Sans', sans-serif" }} />
            <button type="button" className="px-3 py-2.5 text-xs font-medium transition-colors duration-300" style={{ background: 'var(--teal)', color: 'var(--charcoal)', border: 'none' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--teal-light)'} onMouseLeave={(e) => e.currentTarget.style.background = 'var(--teal)'}>→</button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6" style={{ borderTop: '1px solid rgba(43,168,160,0.08)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
        <span>© 2025 All Rights Reserved · <a href="https://www.mediaminds.ae/" style={{ color: 'var(--teal)', textDecoration: 'none' }}>Media Minds UAE</a></span>
        <span>management@mediaminds.ae · United Arab Emirates</span>
      </div>
    </footer>
  )
}
