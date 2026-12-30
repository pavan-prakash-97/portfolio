import { ArrowUpRight, Check, Cloud, Monitor, Radio, Smartphone } from 'lucide-react'
import { about, services } from '../data/portfolioData'
import { Reveal } from './ui/Reveal'
import { TiltCard } from './ui/TiltCard'

const icons = { monitor: Monitor, smartphone: Smartphone, radio: Radio, cloud: Cloud }

export function Services() {
  return (
    <section id="about" className="py-24 sm:py-32" aria-labelledby="about-title">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.6fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-5">{about.overline}</p>
          <h2 id="about-title" className="display text-6xl text-jet sm:text-7xl">
            {about.title[0]}
            <br />
            <span className="text-paper">{about.title[1]}</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-paper/90">{about.body}</p>
          <ul className="mt-6 space-y-3">
            {about.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-paper/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-jet" strokeWidth={3} />
                {p}
              </li>
            ))}
          </ul>
          <a href="#experience" className="pill-outline group mt-8">
            More about me
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <Reveal key={s.title} delay={i * 0.08} className={i % 2 === 1 ? 'sm:mt-10' : ''}>
                <TiltCard className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-jet p-6 shadow-[0_24px_40px_-28px_rgba(5,2,2,0.9)] transition-colors duration-500 hover:bg-paper sm:p-8">
                  {/* crimson rule that stretches on hover */}
                  <span aria-hidden className="absolute left-8 top-0 h-1 w-12 rounded-b-full bg-peach transition-all duration-500 group-hover:w-[calc(100%-4rem)] group-hover:bg-crimson" />
                  {/* oversized outlined index */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -bottom-6 -right-2 font-display text-[9rem] leading-none text-transparent transition-all duration-500 [-webkit-text-stroke:1.5px_rgba(252,225,214,0.18)] group-hover:[-webkit-text-stroke:1.5px_rgba(184,32,27,0.55)]"
                  >
                    0{i + 1}
                  </span>
                  <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-crimson text-paper [transform:translateZ(40px)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="display relative mt-8 text-3xl leading-[0.95] text-paper transition-colors duration-500 group-hover:text-jet [transform:translateZ(30px)]">{s.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-paper/65 transition-colors duration-500 group-hover:text-jet/70">{s.description}</p>
                  <p className="relative mt-auto pt-8 text-[11px] font-semibold leading-relaxed tracking-[0.14em] text-peach/80 uppercase transition-colors duration-500 group-hover:text-crimson">
                    {s.tags.join('  /  ')}
                  </p>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
