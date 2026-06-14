import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

interface Certificate {
  title: string
  issuer: string
  status: string
}

const CERTIFICATES: Certificate[] = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Coursera / Stanford Online',
    status: 'In Progress',
  },
  {
    title: 'Deep Learning Specialization',
    issuer: 'Coursera / DeepLearning.AI',
    status: 'In Progress',
  },
  {
    title: 'Data Science Professional Certificate',
    issuer: 'IBM / Coursera',
    status: 'Planned',
  },
  {
    title: 'Python for Data Science',
    issuer: 'Various Platforms',
    status: 'Completed',
  },
  {
    title: 'SQL for Data Analysis',
    issuer: 'Udacity / Coursera',
    status: 'Completed',
  },
]

export default function CertificatesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const headingEls = section.querySelectorAll('.certs-heading > *')
    const cards = section.querySelectorAll('.cert-card')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    })

    tl.from(headingEls, {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
    }).from(
      cards,
      {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      },
      '-=0.3'
    )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="section-padding"
      style={{ background: '#121216' }}
    >
      <div className="max-w-[1000px] mx-auto px-6">
        <div className="certs-heading text-center mb-14">
          <SectionLabel text="CERTIFICATIONS" centered />
          <h2 className="font-['Playfair_Display'] text-[clamp(32px,5vw,64px)] font-normal text-white mb-4">
            Continuous Learning
          </h2>
          <p className="font-['Inter'] text-base font-light text-white/50">
            Always expanding my knowledge through online courses and hands-on
            projects.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.title}
              className="cert-card flex items-center gap-5 p-6 border border-white/[0.06] transition-all duration-300 hover:border-[rgba(255,213,79,0.2)] hover:translate-x-1 cursor-default"
              style={{ background: 'rgba(5, 5, 7, 0.6)' }}
              tabIndex={0}
            >
              {/* Icon */}
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(100, 255, 218, 0.08)',
                  border: '1px solid rgba(100, 255, 218, 0.15)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#64FFDA"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="7" />
                  <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                </svg>
              </div>

              {/* Text */}
              <div className="flex-grow min-w-0">
                <p className="font-['Inter'] text-base font-normal text-white truncate">
                  {cert.title}
                </p>
                <p className="font-['JetBrains_Mono'] text-[11px] uppercase text-white/35 tracking-wider mt-1">
                  {cert.issuer}
                </p>
              </div>

              {/* Status Badge */}
              <div
                className="flex-shrink-0 font-['JetBrains_Mono'] text-[11px] uppercase px-3 py-1 border"
                style={{
                  background: 'rgba(255, 213, 79, 0.08)',
                  color: '#FFD54F',
                  borderColor: 'rgba(255, 213, 79, 0.15)',
                }}
              >
                {cert.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
