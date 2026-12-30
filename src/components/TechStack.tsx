import { motion } from 'framer-motion'
import { techStack } from '../data/portfolioData'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { TechIcon } from './ui/TechIcon'

const all = techStack.flatMap((g) => g.items)

export function TechStack() {
  return (
    <section id="skills" className="overflow-hidden py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading
          overline="Tech stack"
          title={
            <span id="skills-title">
              Tools I <span className="text-paper">ship with</span>
            </span>
          }
          aside={<p className="max-w-sm text-sm text-paper/85">{all.length} skills across mobile, web, backend, data, cloud and engineering practice.</p>}
        />

        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {techStack.map((group, gi) => (
            <Reveal key={group.group} delay={gi * 0.06} className="border-t-[3px] border-jet pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-3xl text-paper">{group.group}</h3>
                <span className="font-display text-lg text-jet">{String(group.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((t) => (
                  <motion.li
                    key={t.name}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="group flex items-center gap-2 rounded-full bg-paper py-1 pl-1 pr-4 text-jet shadow-[0_6px_14px_-10px_rgba(5,2,2,0.8)] transition-colors duration-300 hover:bg-jet hover:text-paper"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-jet text-paper transition-colors duration-300 group-hover:bg-crimson">
                      <TechIcon name={t.icon} className="h-4 w-4" />
                    </span>
                    <span className="text-[13px] font-semibold">{t.name}</span>
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Editorial marquee */}
      <div aria-hidden className="mt-20 -rotate-2 bg-jet py-5">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-10 motion-reduce:animate-none">
          {[...all, ...all].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-4xl tracking-wide text-paper uppercase sm:text-5xl">
              {t.name}
              <span className="text-rose">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
