import { Fragment } from 'react'
import { Reveal } from './primitives'
import { PencilRuler, Eye, HardHat } from 'lucide-react'

const actors = [
  { icon: PencilRuler, who: 'Архитектор', does: 'рисует' },
  { icon: Eye, who: 'Заказчик', does: 'представляет' },
  { icon: HardHat, who: 'Строитель', does: 'делает' },
]

export function Problem() {
  return (
    <section id="problem" className="relative bg-ink min-h-screen flex flex-col justify-center py-16 text-paper">
      <div className="absolute inset-0 grid-lines opacity-[0.08]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow text-paper/50">
              <span className="h-px w-6 bg-accent-soft" />
              Проблема
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.05] text-balance sm:text-4xl md:text-5xl">
              «Мы говорили про другое»
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-paper/60 sm:text-lg">
              Архитектор рисует, заказчик представляет, строитель делает — и все
              трое видят разное. Недопонимание превращается в ошибки, переделки и
              споры.
            </p>
          </Reveal>
        </div>

        <div className="mx-auto mt-10 flex max-w-4xl flex-col items-stretch gap-3 sm:mt-14 sm:flex-row sm:items-center sm:gap-3">
          {actors.map((a, i) => (
            <Fragment key={a.who}>
              <Reveal delay={0.1 + i * 0.08} className="flex-1">
                <div className="rounded-3xl border border-white/10 bg-paper/[0.04] p-5 text-center backdrop-blur transition-colors duration-300 hover:border-white/20 hover:bg-paper/[0.07] sm:p-7">
                  <a.icon size={26} strokeWidth={1.5} className="mx-auto text-accent-glow" />
                  <div className="mt-4 text-lg font-bold">{a.who}</div>
                  <div className="text-sm text-paper/50">{a.does}</div>
                </div>
              </Reveal>
              {i < actors.length - 1 && (
                <span className="hidden select-none text-xl font-light text-paper/30 sm:block">≠</span>
              )}
            </Fragment>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-xl font-medium leading-relaxed text-balance md:text-2xl">
            Мы теряем деньги, время и доверие просто потому, что не можем{' '}
            <span className="text-accent-glow">прожить здание</span> до его появления.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
