import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ASCIIRainCanvas from '../components/ASCIIRainCanvas'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLParagraphElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.to(labelRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
      .to(
        headlineRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.5'
      )
      .to(
        subRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.5'
      )
      .to(
        ctaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.4'
      )

    return () => {
      tl.kill()
    }
  }, [])

  const scrollToProjects = () => {
    const el = document.querySelector('#projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Background gradient at bottom for text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(5, 5, 7, 0.7) 0%, transparent 40%)',
        }}
      />

      {/* ASCII Rain Canvas */}
      <ASCIIRainCanvas />

      {/* Content */}
      <div className="relative z-[2] flex flex-col items-center justify-end h-full pb-[15vh] px-6">
        <div className="max-w-[700px] text-center">
          <p
            ref={labelRef}
            className="opacity-0 translate-y-4 font-['JetBrains_Mono'] text-xs uppercase tracking-[0.15em] text-[#64FFDA] mb-6"
          >
            DATA SCIENTIST & ML ENGINEER
          </p>

          <h1
            ref={headlineRef}
            className="opacity-0 translate-y-4 font-['Playfair_Display'] text-[clamp(40px,7vw,80px)] font-normal text-white leading-[1.1] tracking-[-0.02em] mb-6"
            style={{
              textShadow:
                '0 0 40px rgba(5, 5, 7, 0.9), 0 0 80px rgba(5, 5, 7, 0.6)',
            }}
          >
            Turning Data Into Intelligence
          </h1>

          <p
            ref={subRef}
            className="opacity-0 translate-y-4 font-['Inter'] text-lg font-light text-white/60 leading-[1.7] max-w-[560px] mx-auto"
          >
            Agricultural Engineering student specializing in Solar Energy.
            Building intelligent systems with Python, Machine Learning, and AI.
          </p>

          <div
            ref={ctaRef}
            className="opacity-0 translate-y-4 flex flex-wrap items-center justify-center gap-4 mt-10"
          >
            <button
              onClick={scrollToProjects}
              className="font-['Inter'] text-sm font-medium bg-[#64FFDA] text-[#050507] px-8 py-3.5 hover:bg-[#88FFE3] transition-colors duration-300 cursor-pointer"
            >
              View Projects
            </button>
            <button
              onClick={scrollToContact}
              className="font-['Inter'] text-sm font-medium border border-white/30 text-white px-8 py-3.5 hover:border-white hover:bg-white/5 transition-all duration-300 cursor-pointer"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
