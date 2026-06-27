import { Reveal, SectionHeader } from './primitives'
import { Upload, Wand2, Headset, Share2 } from 'lucide-react'

const steps = [
  {
    icon: Upload,
    title: 'Загрузка модели',
    text: 'Архитектор загружает 3D-модель объекта на платформу — в привычном формате, без смены процесса.',
  },
  {
    icon: Wand2,
    title: 'Авто-подготовка под VR',
    text: 'Система расставляет освещение, навигационные точки и маршруты, оптимизирует геометрию.',
  },
  {
    icon: Headset,
    title: 'Погружение',
    text: 'Заказчик надевает гарнитуру и попадает внутрь: ходит по этажам, оценивает объёмы, смотрит виды из окна.',
  },
  {
    icon: Share2,
    title: 'Удалённый guided-tour',
    text: 'Если клиент в другом городе — дистанционная экскурсия в VR с голосовым сопровождением менеджера.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="min-h-screen flex flex-col justify-center py-16">
      <div className="container-x">
        <SectionHeader
          eyebrow="Как это работает"
          title="Виртуальная стройка до реальной стройки"
          description="ArchVR встроен в цикл продаж: менеджер проводит клиента по объекту, меняет конфигурации и демонстрирует варианты в реальном времени."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="card-hover group relative overflow-hidden md:h-full">
                <s.icon size={26} strokeWidth={1.5} className="relative text-accent" />
                <h3 className="relative mt-5 text-lg font-bold">{s.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
