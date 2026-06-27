import { Reveal, SectionHeader } from './primitives'
import { Gauge, CloudCog, ShieldCheck, Palette, Wifi, Layers } from 'lucide-react'

export function Features() {
  return (
    <section id="features" className="relative min-h-screen flex flex-col justify-center py-16">
      <div className="container-x">
        <SectionHeader
          eyebrow="Возможности"
          title="Почему это работает"
          description="Сочетание виртуальной реальности и адаптивной визуализации превращает сложные модели в лёгкие интерактивные сцены — без «тяжёлых» файлов и долгих загрузок."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 md:auto-rows-[minmax(0,1fr)] md:grid-cols-3">
          {/* Large bento — performance */}
          <Reveal className="md:col-span-2" delay={0}>
            <div className="card-hover relative h-full overflow-hidden bg-gradient-to-br from-white to-paper-tint">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/10 blur-2xl" />
              <Gauge
                size={220}
                strokeWidth={0.6}
                className="pointer-events-none absolute -bottom-12 -right-8 text-accent/[0.06]"
              />
              <div className="relative">
                <Gauge size={28} strokeWidth={1.5} className="text-accent" />
                <h3 className="mt-5 text-2xl font-extrabold tracking-tightest">
                  Погружение за несколько секунд
                </h3>
                <p className="mt-3 max-w-md text-ink-muted">
                  Платформа автоматически оптимизирует проекты: ретопология и
                  лайтбейкинг обеспечивают плавную работу даже на стандартных
                  VR-устройствах. Никаких задержек.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {['Авто-ретопология', 'Лайтбейкинг', 'LOD-оптимизация', 'Без фризов'].map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <FeatureCard
              icon={<CloudCog size={28} strokeWidth={1.5} />}
              title="Облачный рендеринг"
              text="Сцены запускаются без нагрузки на клиентскую машину — рендеринг в защищённом облаке."
            />
          </Reveal>

          <Reveal delay={0.12}>
            <FeatureCard
              icon={<Wifi size={28} strokeWidth={1.5} />}
              title="Автономно и удалённо"
              text="Работает офлайн и в режиме удалённой презентации — guided-tour даже для клиента из другого города."
            />
          </Reveal>

          <Reveal delay={0.16}>
            <FeatureCard
              icon={<ShieldCheck size={28} strokeWidth={1.5} />}
              title="Безопасность 152-ФЗ"
              text="Данные на серверах в РФ, шифрование, разграничение ролей, версионность и логирование сессий."
            />
          </Reveal>

          <Reveal delay={0.2}>
            <FeatureCard
              icon={<Palette size={28} strokeWidth={1.5} />}
              title="White-label"
              text="Быстрая кастомизация под бренд заказчика и совместная работа над проектом."
            />
          </Reveal>

          {/* Wide bottom — integrations */}
          <Reveal className="md:col-span-3" delay={0.24}>
            <div className="card-hover flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <Layers size={28} strokeWidth={1.5} className="shrink-0 text-accent" />
                <div>
                  <h3 className="text-lg font-bold">Интеграция с привычной средой</h3>
                  <p className="mt-1 max-w-xl text-sm text-ink-muted">
                    Импорт из BIM-платформ и Unity позволяет архитекторам работать
                    как раньше — VR-демо собирается за день, а не за недели.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['BIM', 'Revit', 'Unity', 'IFC', 'glTF'].map((t) => (
                  <span key={t} className="rounded-xl border border-ink/[0.08] bg-paper-soft px-3.5 py-2 text-sm font-semibold text-ink-soft">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="card-hover md:h-full">
      <span className="text-accent">{icon}</span>
      <h3 className="mt-5 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
    </div>
  )
}
