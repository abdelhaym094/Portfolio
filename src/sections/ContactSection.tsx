import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

const CONTACT_LINKS = [
  {
    label: 'abdelhaym953@gmail.com',
    href: 'mailto:abdelhaym953@gmail.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohamed-abdelhay-3361a2308',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    href: 'https://github.com/abdelhaym953-create',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: 'Portfolio',
    href: 'https://portfolio-mohamed-abdelha777.streamlit.app/',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" x2="21" y1="14" y2="3" />
      </svg>
    ),
  },
]

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const els = section.querySelectorAll('.contact-animate')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })

    tl.from(els, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
    })

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="pt-40 pb-[120px] px-6 bg-[#050507]"
    >
      <div className="max-w-[700px] mx-auto text-center">
        <div className="contact-animate">
          <SectionLabel text="GET IN TOUCH" centered />
        </div>

        <h2 className="contact-animate font-['Playfair_Display'] text-[clamp(32px,5vw,64px)] font-normal text-white mt-4">
          Let's Build Something Together
        </h2>

        <p className="contact-animate font-['Inter'] text-base font-light text-white/60 leading-[1.7] mt-6">
          I'm currently open to internships, collaborations, and entry-level
          opportunities in Data Science and Machine Learning. Whether you have a
          project in mind or just want to connect, I'd love to hear from you.
        </p>

        <div className="contact-animate mt-10">
          <a
            href="mailto:abdelhaym953@gmail.com"
            className="inline-block font-['Inter'] text-sm font-medium bg-[#64FFDA] text-[#050507] px-10 py-4 hover:bg-[#88FFE3] transition-colors duration-300"
          >
            Say Hello
          </a>
        </div>

        {/* Contact Links */}
        <div className="contact-animate flex flex-wrap justify-center gap-8 mt-12">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex items-center gap-2 text-[#64FFDA] hover:text-white transition-colors duration-300 group"
            >
              {link.icon}
              <span className="font-['JetBrains_Mono'] text-xs text-white/50 group-hover:text-white transition-colors">
                {link.label}
              </span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <p className="contact-animate font-['JetBrains_Mono'] text-[11px] text-white/20 mt-20">
          &copy; 2025 Mohamed Abdelhay. Built with passion for data and code.
        </p>
      </div>
    </section>
  )
}
