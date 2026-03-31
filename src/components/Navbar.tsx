import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'


const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[900] flex items-center justify-between transition-all duration-500"
      style={{
        padding: scrolled ? '0.9rem 5vw' : '1.6rem 5vw',
        background: scrolled ? 'rgba(11,21,19,0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(22px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(43,168,160,0.12)' : '1px solid transparent',
      }}
    >
      <motion.a href="#" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
        <img
          src="https://lirp.cdn-website.com/1fc9b044/dms3rep/multi/opt/mediaMindsLogoOnlyLandscape-1920w.png"
          alt="Media Minds UAE"
          className="h-10 brightness-110"
        />
      </motion.a>

      <motion.ul className="hidden md:flex items-center gap-8 list-none" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="relative text-xs tracking-[0.14em] uppercase transition-colors duration-300 group" style={{ color: 'var(--silver-light)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--teal)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--silver-light)'}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full" style={{ background: 'var(--teal)' }} />
            </a>
          </li>
        ))}
      </motion.ul>

      <motion.a
        href="tel:+971-50-253-8369"
        className="hidden md:inline-flex px-5 py-2.5 text-xs tracking-[0.12em] uppercase transition-all duration-300"
        style={{ border: '1px solid var(--teal)', color: 'var(--teal)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--teal)'; e.currentTarget.style.color = 'var(--charcoal)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(43,168,160,0.3)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--teal)'; e.currentTarget.style.boxShadow = 'none' }}
      >
        Speak to Us
      </motion.a>

      <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen((v) => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <span className="block w-6 h-px transition-all duration-300" style={{ background: 'var(--teal)', transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
        <span className="block w-6 h-px transition-all duration-300" style={{ background: 'var(--teal)', opacity: menuOpen ? 0 : 1 }} />
        <span className="block w-6 h-px transition-all duration-300" style={{ background: 'var(--teal)', transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="absolute top-full left-0 right-0 flex flex-col"
            style={{ background: 'rgba(11,21,19,0.98)', borderTop: '1px solid rgba(43,168,160,0.1)' }}
          >
            {links.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
                className="px-6 py-4 text-xs tracking-[0.16em] uppercase border-b"
                style={{ color: 'var(--silver-light)', borderColor: 'rgba(43,168,160,0.07)' }}
              >{l.label}</a>
            ))}
            <a href="tel:+971-50-253-8369" className="px-6 py-4 text-xs tracking-[0.16em] uppercase font-medium" style={{ color: 'var(--teal)' }}>
              Speak to Us →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}