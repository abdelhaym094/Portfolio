import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from '../components/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  title: string
  description: string
  image: string
  tags: string[]
}

const PROJECTS: Project[] = [
  {
    title: 'Solar Energy Prediction',
    description:
      'Predicting solar radiation using Machine Learning models with feature engineering and multiple regression algorithms.',
    image: '/images/img-3.jpg',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy'],
  },
  {
    title: 'Online Sales Dashboard',
    description:
      'Interactive dashboard for analyzing sales performance with real-time data visualization and trend analysis.',
    image: '/images/img-4.jpg',
    tags: ['Streamlit', 'Pandas', 'Plotly', 'Python'],
  },
  {
    title: 'Hotel Booking Intelligence',
    description:
      'Data analysis and visualization for hotel booking trends, uncovering seasonal patterns and customer behavior insights.',
    image: '/images/img-5.jpg',
    tags: ['Python', 'Seaborn', 'Matplotlib', 'SQL'],
  },
  {
    title: 'DataVision-AI',
    description:
      'AI-powered data analytics project leveraging machine learning for automated insight extraction and intelligent reporting.',
    image: '/images/img-2.jpg',
    tags: ['Python', 'ML', 'AI', 'Streamlit'],
  },
]

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const headingEls = section.querySelectorAll('.projects-heading > *')
    const cards = section.querySelectorAll('.project-card')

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
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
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
      id="projects"
      className="section-padding bg-[#050507]"
    >
      <div className="content-max">
        <div className="projects-heading text-center mb-16">
          <SectionLabel text="FEATURED PROJECTS" centered />
          <h2 className="font-['Playfair_Display'] text-[clamp(32px,5vw,64px)] font-normal text-white">
            Selected Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="project-card group bg-[#121216] border border-white/[0.06] overflow-hidden transition-all duration-500 hover:border-[rgba(100,255,218,0.2)]"
              tabIndex={0}
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="font-['Playfair_Display'] text-[22px] font-normal text-white">
                  {project.title}
                </h3>
                <p className="font-['Inter'] text-sm font-light text-white/50 leading-[1.6] mt-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-['JetBrains_Mono'] text-[11px] uppercase text-[#64FFDA] bg-[rgba(100,255,218,0.08)] px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 mt-4">
                  <span className="font-['JetBrains_Mono'] text-xs text-white/40 hover:text-[#FFD54F] transition-colors cursor-default">
                    GitHub &rarr;
                  </span>
                  <span className="font-['JetBrains_Mono'] text-xs text-white/40 hover:text-[#FFD54F] transition-colors cursor-default">
                    Live Demo &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
