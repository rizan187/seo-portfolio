import { Briefcase, Download, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { SITE } from '../data/site'

const timeline = [
  {
    year: '2019',
    type: 'Experience',
    icon: Briefcase,
    title: 'Web Design Trainee',
    org: 'IT Training Nepal',
    points: [
      'Developed responsive websites using HTML, CSS, and JavaScript.',
      'Learned UI/UX principles and applied them to page layouts.',
      'Explored website optimization techniques and accessibility basics.',
    ],
  },
  {
    year: '2019 — 2021',
    type: 'Education',
    icon: GraduationCap,
    title: '+2 Management (Computer Science)',
    org: 'Trinity International College',
    points: [
      'Built a foundation in computer science and business management.',
      'Developed an early interest in the web, content, and digital systems.',
    ],
  },
  {
    year: '2022 — Present',
    type: 'Education',
    icon: GraduationCap,
    title: 'Bachelor in Computer Application (BCA)',
    org: 'Trinity International College',
    points: [
      'Studying programming, databases, web technologies, and information systems.',
      'Applying coursework to practical web structure, performance, and SEO exercises.',
    ],
  },
  {
    year: 'Now',
    type: 'Learning',
    icon: Sparkles,
    title: 'Building a search-first portfolio',
    org: 'Independent practice · Kathmandu',
    points: [
      'Documenting academic and practice projects with an honest, process-first approach.',
      'Deepening technical SEO fundamentals and exploring AEO and GEO.',
      'Looking for an SEO internship or junior role to learn inside a real team.',
    ],
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="theme-paper section-y relative overflow-hidden border-b border-[#12151b]/10"
    >
      <div className="grid-lines-dark pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionHeading
                tone="light"
                index="07"
                label="Experience & education"
                title={
                  <>
                    The path{' '}
                    <em className="text-display italic text-[#2d4a35]">so far.</em>
                  </>
                }
                intro="A short record of training, study, and the work I am doing now. No fictional job titles — just the steps that led here."
              />

              <a href={SITE.cv} download className="btn btn-dark mt-8">
                <Download size={14} />
                Download CV
              </a>

              <div className="mt-8 rounded-xl border border-[#12151b]/12 bg-white/40 p-5">
                <p className="eyebrow text-[#5f6a5b]">Availability</p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#384234]">
                  Open to SEO internships and junior-level opportunities in Nepal.
                </p>
                <p className="mt-3 flex items-center gap-2 text-[11px] text-[#5f6a5b]">
                  <MapPin size={12} className="text-[#2d4a35]" />
                  Kathmandu, Nepal · on-site or hybrid
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-l border-[#12151b]/18 pl-6 sm:pl-9">
              {timeline.map((item, index) => (
                <Reveal key={item.title} delay={index * 60}>
                  <div className="relative pb-10 last:pb-0">
                    <span className="absolute -left-[31px] top-1 grid h-3 w-3 place-items-center rounded-full border border-[#f1eee6] bg-[#2d4a35] sm:-left-[43px]" />
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#5f6a5b]">
                        {item.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#12151b]/12 bg-white/40 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-[#5f6a5b]">
                        <item.icon size={9} />
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[1.15rem] font-medium leading-snug text-[#171d16]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#5c6658]">{item.org}</p>

                    <ul className="mt-4 space-y-2">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#525c4e]"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#2d4a35]/60" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
