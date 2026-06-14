import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'
import StarfieldCanvas from '../components/StarfieldCanvas'

gsap.registerPlugin(ScrollTrigger)

interface SkillCategory {
  title: string
  skills: string[]
  highlight?: boolean
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: ['Python', 'SQL'],
  },
  {
    title: 'Data Analysis & ML',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-Learn',
      'Feature Engineering',
      'Classification',
      'Regression',
      'Model Evaluation',
    ],
  },
  {
    title: 'Visualization & Deployment',
    skills: ['Streamlit', 'Power BI', 'Jupyter Notebook', 'Git', 'GitHub'],
  },
  {
    title: 'Core Interests',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Artificial Intelligence',
      'Data Science',
      'Solar Energy',
      'Data Analytics',
    ],
    highlight: true,
  },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const headingEls = section.querySelectorAll('.skills-heading > *')
    const cards = section.querySelectorAll('.skill-card')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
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
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      id="skills"
      className="relative min-h-screen section-padding overflow-hidden"
    >
      {/* Starfield Background */}
      <StarfieldCanvas />

      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'rgba(5, 5, 7, 0.7)' }}
      />

      {/* Content */}
      <div className="relative z-[2] content-max">
        <div className="skills-heading text-center mb-16">
          <SectionLabel text="TECHNICAL SKILLS" centered />
          <h2 className="font-['Playfair_Display'] text-[clamp(32px,5vw,64px)] font-normal text-white">
            Tools & Technologies
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="skill-card p-8 border border-white/[0.06] transition-all duration-400 hover:border-[rgba(100,255,218,0.2)]"
              style={{
                background: 'rgba(18, 18, 22, 0.85)',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  '0 0 30px rgba(100, 255, 218, 0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <h3 className="font-['JetBrains_Mono'] text-xs uppercase tracking-[0.1em] text-[#FFD54F] mb-5">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-['Inter'] text-[13px] text-white/70 px-3.5 py-1.5 border"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderColor: category.highlight
                        ? 'rgba(100, 255, 218, 0.15)'
                        : 'rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
