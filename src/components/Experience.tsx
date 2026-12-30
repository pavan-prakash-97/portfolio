import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, GraduationCap, MapPin, Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { education, experience } from '../data/portfolioData'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Experience() {
  const [open, setOpen] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="py-24 sm:py-32" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading
          overline="Work experience"
          title={
            <span id="experience-title">
              Where I&apos;ve <span className="text-paper">built</span>
            </span>
          }
          aside={<p className="max-w-sm text-sm text-paper/85">Five product teams across India and the USA — all remote, all shipping to real users.</p>}
        />

        <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr]">
          <ol ref={listRef} className="relative">
            {/* Timeline rail + scroll-linked fill */}
            <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-paper/20" />
            <motion.span
              aria-hidden
              style={{ scaleY: progress }}
              className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-jet"
            />

            {experience.map((job, i) => {
              const isOpen = open === i
              const panelId = `exp-panel-${i}`
              return (
                <Reveal as="li" key={job.company} delay={i * 0.05} className="relative pb-4 pl-14">
                  <span
                    aria-hidden
                    className={`absolute left-[11px] top-7 h-[17px] w-[17px] rounded-full border-2 transition-colors duration-300 ${
                      isOpen ? 'border-jet bg-paper' : 'border-paper/60 bg-crimson'
                    }`}
                  />
                  <div
                    className={`relative overflow-hidden transition-all duration-500 ${
                      isOpen
                        ? 'rounded-[24px] bg-peach text-jet shadow-[0_24px_40px_-28px_rgba(5,2,2,0.9)]'
                        : 'rounded-none border-b border-paper/20 hover:border-paper/60'
                    }`}
                  >
                    {isOpen && <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-crimson" />}
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="flex-1">
                        <p className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${isOpen ? 'text-crimson' : 'text-paper/75'}`}>{job.period}</p>
                        <h3 className="display mt-2 text-3xl text-jet sm:text-4xl">{job.company}</h3>
                        <p className={`mt-1 font-semibold ${isOpen ? 'text-jet/80' : 'text-paper'}`}>{job.role}</p>
                      </div>
                      <span
                        className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                          isOpen ? 'rotate-45 bg-crimson text-paper' : 'border border-paper/30 text-paper'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-6 sm:px-6">
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-jet/70">
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5" /> {job.location}
                              </span>
                              <span className="rounded-full bg-jet px-2.5 py-1 text-[11px] font-semibold text-paper">{job.type}</span>
                              {job.url && (
                                <a href={job.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-crimson underline-offset-4 hover:underline">
                                  Visit product <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>
                            <p className="mt-4 text-sm leading-relaxed text-jet/85">{job.summary}</p>
                            <ul className="mt-4 space-y-2.5">
                              {job.highlights.map((h) => (
                                <li key={h} className="flex gap-3 text-sm leading-relaxed text-jet/75">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-crimson" />
                                  {h}
                                </li>
                              ))}
                            </ul>
                            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-jet/10 pt-4">
                              {job.stack.map((s) => (
                                <span key={s} className="text-[11px] font-bold tracking-[0.14em] text-jet/70 uppercase">
                                  # {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </ol>

          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-jet p-7 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-crimson text-paper">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <h3 className="display text-3xl text-paper">Education</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {education.map((e) => (
                  <li key={e.school} className="rounded-2xl border border-paper/15 p-5">
                    <p className="font-semibold text-paper">{e.degree}</p>
                    <p className="mt-1 text-sm text-paper/60">{e.school}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-paper/60">
                Agile / Scrum teams · API design & integration · Git-based workflows
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
