import { Reveal, SectionHeader } from './primitives'
import { Compass, Building, Briefcase, ArrowUpRight } from 'lucide-react'

const segments = [
  {
    icon: Compass,
    who: 'Архитекторы и бюро',
    text: 'Доносите идею до клиента без «плоских» чертежей. VR-демо за день, без смены процесса.',
  },
  {
    icon: Building,
    who: 'Девелоперы',
    text: 'Продавайте на этапе проектирования: клиент принимает решение быстрее и соглашается на апгрейды.',
  },
  {
    icon: Briefcase,
    who: 'Агентства недвижимости',
    text: 'Превратите показ в эмоциональный опыт и закрывайте сделки с меньшим числом возражений.',
  },
]

export function ForWhom() {
  return (
    <section id="for-whom" className="min-h-screen flex flex-col justify-center py-16">
      <div className="container-x">
        <SectionHeader
          eyebrow="Для кого"
          title="Инструмент, а не красивый эффект"
          description="ArchVR ориентирован на B2B: мы учитываем бизнес-метрики заказчиков, а не массовый рынок."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {segments.map((s, i) => (
            <Reveal key={s.who} delay={i * 0.08}>
              <div className="card-hover group md:h-full">
                <div className="flex items-center justify-between">
                  <s.icon size={28} strokeWidth={1.5} className="text-ink" />
                  <ArrowUpRight
                    size={20}
                    className="text-ink-faint transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>
                <h3 className="mt-6 text-xl font-bold">{s.who}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
