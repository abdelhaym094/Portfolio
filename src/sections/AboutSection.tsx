import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const leftEls = section.querySelectorAll('.about-left > *')
    const rightEl = section.querySelector('.about-right')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })

    tl.from(leftEls, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
    }).from(
      rightEl,
      {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      },
      '-=0.5'
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding bg-[#050507]"
    >
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-16 items-center">
          {/* Left Column - Text */}
          <div className="about-left">
            <SectionLabel text="ABOUT ME" />

            <h2 className="font-['Playfair_Display'] text-[clamp(28px,4vw,48px)] font-normal text-white leading-[1.15] tracking-[-0.01em] mb-8">
              Bridging Engineering & Intelligence
            </h2>

            <p className="font-['Inter'] text-base font-light text-white/60 leading-[1.8] mb-6">
              I'm Mohamed Abdelhay, a 21-year-old Agricultural Engineering
              student from Egypt with a specialization in Solar Energy. My
              academic journey has given me a deep appreciation for sustainable
              technology, while my passion for data science and artificial
              intelligence drives me to build intelligent, data-driven
              solutions.
            </p>

            <p className="font-['Inter'] text-base font-light text-white/60 leading-[1.8] mb-6">
              I work at the intersection of engineering and AI — using Python,
              Machine Learning, and Deep Learning to extract meaningful insights
              from complex datasets. From predicting solar radiation patterns to
              analyzing hotel booking trends, I transform raw data into
              actionable intelligence.
            </p>

            <p className="font-['Inter'] text-base font-light text-white/60 leading-[1.8] mb-10">
              My goal is to become a Machine Learning Engineer or Data
              Scientist, contributing to innovative projects that combine data
              and technology to create positive real-world impact.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-12">
              <div>
                <p className="font-['Playfair_Display'] text-4xl text-[#FFD54F]">
                  23
                </p>
                <p className="font-['JetBrains_Mono'] text-[11px] uppercase text-white/35 tracking-wider mt-1">
                  Years Old
                </p>
              </div>
              <div>
                <p className="font-['Playfair_Display'] text-4xl text-[#FFD54F]">
                  4+
                </p>
                <p className="font-['JetBrains_Mono'] text-[11px] uppercase text-white/35 tracking-wider mt-1">
                  ML Projects
                </p>
              </div>
              <div>
                <p className="font-['Playfair_Display'] text-4xl text-[#FFD54F]">
                  3+
                </p>
                <p className="font-['JetBrains_Mono'] text-[11px] uppercase text-white/35 tracking-wider mt-1">
                  Years Coding
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="about-right flex flex-col items-center">
            <div
              className="w-full max-w-[400px] border border-white/[0.08] overflow-hidden"
              style={{
                boxShadow: '0 0 60px rgba(100, 255, 218, 0.08)',
              }}
            >
              <img
                src="/images/img-1.jpg"
                alt="Mohamed Abdelhay"
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="font-['JetBrains_Mono'] text-[11px] text-white/35 tracking-wider mt-4 text-center">
              Egypt &middot; Agricultural Engineering &middot; Solar Energy
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
