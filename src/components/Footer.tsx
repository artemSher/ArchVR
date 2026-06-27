import { Link } from 'react-router-dom'
import { Logo } from './Logo'

const cols = [
  {
    title: 'Продукт',
    links: [
      { label: 'Возможности', href: '#features' },
      { label: 'Как это работает', href: '#how' },
      { label: 'Тарифы', href: '#pricing' },
    ],
  },
  {
    title: 'Компания',
    links: [
      { label: 'Для кого', href: '#for-whom' },
      { label: 'Контакты', href: '#contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-ink/[0.07] bg-ink">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <img 
                src="/assets/logo long white.svg" 
                alt="ArchVR" 
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              VR-платформа для архитектурного моделирования и визуализации.
              Прозрачность, вовлечённость и точность для девелоперов и архитекторов.
            </p>
            <img 
              src="/assets/footer_lodo_2-H9EwhAbV.svg" 
              alt="ArchVR" 
              className="mt-6 h-8 w-auto"
            />
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-sm font-bold text-paper">{c.title}</div>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="text-sm text-paper/60 transition-colors hover:text-paper">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink/[0.07] pt-6 text-sm text-paper/60 sm:flex-row">
          <span>© {new Date().getFullYear()} ArchVR. Все права защищены.</span>
          <div className="flex gap-6">
            <a href="/privacy" className="transition-colors hover:text-paper">Политика конфиденциальности</a>
            <a href="/terms" className="transition-colors hover:text-paper">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
