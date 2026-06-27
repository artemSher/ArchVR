import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24 pb-16 md:pt-20"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-paper" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent-glow/10 blur-[120px]" />

      <div className="container-x relative">
        <div className="flex flex-col items-center gap-8 md:grid md:grid-cols-2 md:gap-16 md:items-start lg:gap-24">
          {/* top: giant wordmark - centered on mobile, left on desktop */}
          <div className="flex items-center justify-center md:justify-start md:items-start">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.06, ease }}
              className="text-center text-5xl font-extrabold leading-[0.85] tracking-tightest sm:text-6xl md:text-left md:text-7xl lg:text-[10rem]"
            >
              <span className="text-ink">Arch</span>
              <span className="bg-gradient-to-br from-accent to-accent-glow bg-clip-text text-transparent">VR</span>
            </motion.h1>
          </div>

          {/* bottom: content with vertical divider */}
          <div className="relative flex w-full flex-col justify-center md:pl-12">
            {/* vertical divider - hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.12, ease }}
              className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-ink/20 to-transparent md:block"
            />

            <div className="text-center md:text-left">
              <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease }}
                className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base md:text-lg"
              >
                Превращаем архитектурную модель в интерактивную VR-сцену.
                Пройдитесь по помещениям, выберите отделку, смените время
                суток — и примите решение быстрее и увереннее.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.28, ease }}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-8"
              >
                <a href="#contact" className="btn-primary w-full px-5 py-3 text-sm sm:w-auto sm:px-6 sm:py-3.5 sm:text-base">
                  Запросить демо
                  <ArrowRight size={18} />
                </a>
                <a href="#how" className="btn-ghost w-full px-5 py-3 text-sm sm:w-auto sm:px-6 sm:py-3.5 sm:text-base">
                  <Play size={16} />
                  Как это работает
                </a>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
