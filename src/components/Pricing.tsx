import { Reveal, SectionHeader } from './primitives'
import { Check } from 'lucide-react'

const tiers = [
  {
    name: 'Free',
    price: '0 ₽',
    period: 'для входа и тестирования',
    features: ['До 1 объекта', 'Базовая конвертация в VR', 'Режим презентации', 'Поддержка по email'],
    cta: 'Начать бесплатно',
    highlight: false,
  },
  {
    name: 'Подписка',
    price: 'до 12 000 ₽',
    period: '/ месяц',
    features: [
      'До 5 объектов',
      'Облачный рендеринг',
      'Удалённый guided-tour',
      'Аналитика посещений сцен',
      'Приоритетная поддержка',
    ],
    cta: 'Запросить демо',
    highlight: true,
  },
  {
    name: 'Лицензия',
    price: 'от 500 000 ₽',
    period: '/ год',
    features: [
      'Безлимит объектов',
      'White-label под бренд',
      'Внедрение как внутренней системы',
      'Индивидуальные VR-сцены и консалтинг',
      'Персональный менеджер',
    ],
    cta: 'Обсудить условия',
    highlight: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="min-h-screen flex flex-col justify-center py-16">
      <div className="container-x">
        <SectionHeader
          eyebrow="Тарифы"
          title="Выберите подходящий тариф"
          description="Freemium для входа, подписки для студий и агентств, лицензии для девелоперов. Плюс VR-сцены «под ключ» и консалтинг."
        />

        <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-4xl p-5 transition-all duration-300 sm:p-8 ${
                  t.highlight
                    ? 'bg-ink text-paper shadow-[0_40px_100px_-40px_rgba(196,149,106,0.6)] lg:-translate-y-3'
                    : 'card-hover'
                }`}
              >
                {t.highlight && (
                  <>
                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/40 blur-3xl" />
                    <span className="absolute right-6 top-6 rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-white">
                      Популярный
                    </span>
                  </>
                )}
                <div className={`relative text-sm font-bold uppercase tracking-widest ${t.highlight ? 'text-accent-glow' : 'text-ink-muted'}`}>
                  {t.name}
                </div>
                <div className="relative mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tightest">{t.price}</span>
                  <span className={`text-sm ${t.highlight ? 'text-paper/50' : 'text-ink-muted'}`}>{t.period}</span>
                </div>

                <ul className="relative mt-7 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check
                        size={18}
                        className={t.highlight ? 'mt-0.5 shrink-0 text-accent-glow' : 'mt-0.5 shrink-0 text-accent'}
                      />
                      <span className={t.highlight ? 'text-paper/80' : 'text-ink-soft'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`relative mt-8 w-full ${
                    t.highlight
                      ? 'btn bg-paper px-5 py-3 text-ink hover:bg-paper-tint'
                      : 'btn-primary'
                  }`}
                >
                  {t.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink-muted">
          VR-сцены «под ключ» и кастомизация интерфейса — по запросу.
        </p>
      </div>
    </section>
  )
}
