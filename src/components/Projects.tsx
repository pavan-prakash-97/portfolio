import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ExternalLink, Lock } from 'lucide-react'
import { useState } from 'react'
import { SiGithub } from 'react-icons/si'
import { contact, featuredProjects, openSourceRepos, type FeaturedProject } from '../data/portfolioData'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './ui/SectionHeading'
import { ProjectCarousel } from './ui/ProjectCarousel'
import { TiltCard } from './ui/TiltCard'

const tabs = [
  { id: 'featured', label: 'Featured' },
  { id: 'oss', label: 'Open source' },
] as const
type Tab = (typeof tabs)[number]['id']

export function Projects() {
  const [tab, setTab] = useState<Tab>('featured')

  return (
    <section id="projects" className="py-24 sm:py-32" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          overline="Featured projects"
          title={
            <span id="projects-title">
              Selected <span className="text-paper">work</span>
            </span>
          }
          aside={
            <div className="flex flex-wrap items-center gap-4">
              <LayoutGroup id="project-tabs">
                <div role="tablist" aria-label="Project type" className="glass flex rounded-full p-1">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      type="button"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className={`relative rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                        tab === t.id ? 'text-paper' : 'text-paper/65 hover:text-paper'
                      }`}
                    >
                      {tab === t.id && (
                        <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-jet" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                      )}
                      <span className="relative">{t.label}</span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-paper uppercase"
              >
                View all on GitHub
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          }
        />

        <AnimatePresence mode="wait" initial={false}>
          {tab === 'featured' ? (
            <motion.div
              key="featured"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCarousel
                items={featuredProjects}
                getKey={(p) => p.name}
                label="Featured projects"
                renderItem={(p) => <FeaturedCard p={p} />}
              />
            </motion.div>
          ) : (
            <motion.ul
              key="oss"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              {openSourceRepos.map((r, i) => (
                <motion.li
                  key={r.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.5 }}
                >
                  <TiltCard max={6} className="flex flex-col overflow-hidden rounded-2xl border border-paper/30 transition-colors duration-500 hover:border-paper hover:bg-paper">
                    {/* window chrome */}
                    <div className="flex items-center gap-3 bg-jet px-4 py-3">
                      <span className="flex gap-1.5" aria-hidden>
                        <span className="h-2.5 w-2.5 rounded-full bg-rose" />
                        <span className="h-2.5 w-2.5 rounded-full bg-peach" />
                        <span className="h-2.5 w-2.5 rounded-full bg-paper/40" />
                      </span>
                      <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-paper/55">~/{r.name}</span>
                      <div className="flex items-center gap-1.5">
                        {r.liveUrl && (
                          <a href={r.liveUrl} target="_blank" rel="noreferrer" aria-label={`${r.name} live demo`} className="grid h-7 w-7 place-items-center rounded-md text-paper/70 transition-colors hover:bg-crimson hover:text-paper">
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.name} on GitHub`} className="grid h-7 w-7 place-items-center rounded-md text-paper/70 transition-colors hover:bg-crimson hover:text-paper">
                          <SiGithub className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5 font-mono">
                      <p className="text-[11px] text-peach/70 transition-colors duration-500 group-hover:text-crimson">
                        <span aria-hidden>$ </span>git clone
                      </p>
                      <h3 className="mt-1 break-all text-lg font-bold text-paper transition-colors duration-500 group-hover:text-jet">{r.name}</h3>
                      <p className="mt-3 font-sans text-sm leading-relaxed text-paper/75 transition-colors duration-500 group-hover:text-jet/70">{r.description}</p>
                      <div className="mt-auto flex items-center justify-between pt-6 text-[11px] font-semibold">
                        <span className="flex items-center gap-2 text-paper/80 transition-colors duration-500 group-hover:text-jet/75">
                          <span className="h-2 w-2 rounded-full bg-peach ring-2 ring-peach/25 group-hover:bg-crimson group-hover:ring-crimson/20" />
                          {r.language}
                        </span>
                        <span aria-hidden className="text-paper/40 transition-all duration-500 group-hover:translate-x-1 group-hover:text-crimson">→</span>
                      </div>
                    </div>
                  </TiltCard>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function FeaturedCard({ p }: { p: FeaturedProject }) {
  return (
    <TiltCard max={8} className="flex flex-col overflow-hidden rounded-[28px] bg-paper text-jet shadow-[0_14px_32px_-20px_rgba(5,2,2,0.6)] transition-[background-color,box-shadow] duration-500 hover:bg-jet hover:shadow-[0_22px_36px_-22px_rgba(5,2,2,0.8)]">
      <div className="relative m-2 aspect-[16/10] overflow-hidden rounded-[22px]">
        <ProjectVisual kind={p.visual} />
        <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-jet uppercase">
          {p.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.18em] text-crimson uppercase">{p.subtitle}</p>
            <h3 className="display mt-1.5 text-4xl transition-colors duration-500 group-hover:text-paper">{p.name}</h3>
          </div>
          {p.liveUrl ? (
            <a
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${p.name} live`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-crimson text-paper transition-transform duration-300 group-hover:rotate-45"
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          ) : (
            <span
              title="Client project — source is private"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-jet/15 text-jet/50 transition-colors duration-500 group-hover:border-paper/25 group-hover:text-paper/60"
            >
              <Lock className="h-4 w-4" />
            </span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-jet/70 transition-colors duration-500 group-hover:text-paper/75">{p.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-jet/20 px-2.5 py-1 text-[11px] font-semibold text-jet/80 transition-colors duration-500 group-hover:border-paper/25 group-hover:text-paper/85"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  )
}
