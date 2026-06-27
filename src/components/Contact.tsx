import { useState } from 'react'
import { Reveal } from './primitives'
import { ArrowRight, Check, Mail } from 'lucide-react'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="relative min-h-screen flex flex-col justify-center py-16">
      <div className="container-x">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-ink/[0.07] bg-paper shadow-[0_50px_120px_-50px_rgba(10,10,10,0.4)] sm:rounded-[2.5rem]">
          <div className="grid md:grid-cols-[1fr_1.1fr]">
            <div className="bg-ink p-6 text-paper sm:p-8 md:p-10">
              <Reveal>
                <h2 className="text-2xl font-extrabold leading-tight tracking-tightest md:text-3xl">
                  Архитектура без иллюзий
                </h2>
                <p className="mt-4 text-paper/60">
                  Проживите проект до первого кирпича. Оставьте заявку — проведём
                  демонстрацию ArchVR на вашем объекте.
                </p>
              </Reveal>
              <div className="mt-8 space-y-4 text-sm">
                {[
                  'Снижение ошибок и переделок',
                  'Быстрее принятие решений',
                  'Демо за день, а не за недели',
                ].map((t) => (
                  <div key={t} className="flex items-center gap-3 text-paper/80">
                    <Check size={16} className="text-accent-glow" />
                    {t}
                  </div>
                ))}
              </div>
              <a
                href="mailto:hello@archvr.ru"
                className="mt-10 inline-flex items-center gap-2 text-sm text-paper/60 transition-colors hover:text-paper"
              >
                <Mail size={16} />
                hello@archvr.ru
              </a>
            </div>

            <div className="p-6 sm:p-8 md:p-10">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/12 text-accent">
                    <Check size={26} strokeWidth={3} />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">Заявка отправлена</h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    Мы свяжемся с вами в ближайшее время.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <Field label="Ваше имя" name="name" placeholder="Иван Иванов" />
                  <Field label="E-mail" name="email" type="email" placeholder="you@company.ru" />
                  <Field label="Компания" name="company" placeholder="Архитектурное бюро" required={false} />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink-soft">Комментарий</label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Расскажите о проекте"
                      className="w-full resize-none rounded-2xl border border-ink/10 bg-paper-soft px-4 py-3 text-sm outline-none transition-all placeholder:text-ink-faint focus:border-accent/50 focus:bg-paper focus:ring-4 focus:ring-accent/10"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5 text-base">
                    Оставить заявку
                    <ArrowRight size={18} />
                  </button>
                  <p className="text-center text-xs text-ink-faint">
                    Нажимая кнопку, вы соглашаетесь с обработкой данных по 152-ФЗ.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required = true,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink-soft">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-ink/10 bg-paper-soft px-4 py-3 text-sm outline-none transition-all placeholder:text-ink-faint focus:border-accent/50 focus:bg-paper focus:ring-4 focus:ring-accent/10"
      />
    </div>
  )
}
