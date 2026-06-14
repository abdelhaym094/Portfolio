import { useState, useEffect, useCallback } from 'react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300"
        style={{
          background: isScrolled ? 'rgba(5, 5, 7, 0.85)' : 'rgba(5, 5, 7, 0.4)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="w-full max-w-[1200px] mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.12em] text-[#64FFDA] hover:text-[#88FFE3] transition-colors"
          >
            MOHAMED ABDELHAY
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="group relative font-['Inter'] text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1 w-full h-px bg-[#64FFDA] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          {/* Resume Button - Desktop */}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="hidden md:block font-['JetBrains_Mono'] text-xs uppercase tracking-wider border border-[#64FFDA] text-[#64FFDA] px-5 py-2 hover:bg-[#64FFDA] hover:text-[#050507] transition-all duration-300"
          >
            RESUME
          </a>

          {/* Hamburger - Mobile */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-6 h-0.5 bg-white transition-transform duration-300"
              style={{
                transform: mobileOpen ? 'rotate(45deg) translateY(4px)' : 'none',
              }}
            />
            <span
              className="block w-6 h-0.5 bg-white transition-opacity duration-300"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 bg-white transition-transform duration-300"
              style={{
                transform: mobileOpen ? 'rotate(-45deg) translateY(-4px)' : 'none',
              }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          style={{
            background: 'rgba(5, 5, 7, 0.97)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-['Playfair_Display'] text-3xl text-white/80 hover:text-[#64FFDA] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="mt-4 font-['JetBrains_Mono'] text-sm uppercase tracking-wider border border-[#64FFDA] text-[#64FFDA] px-8 py-3 hover:bg-[#64FFDA] hover:text-[#050507] transition-all duration-300"
          >
            RESUME
          </a>
        </div>
      )}
    </>
  )
}
