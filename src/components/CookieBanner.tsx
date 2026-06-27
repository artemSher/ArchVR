import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const KEY = 'archvr_cookie_consent'

export function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem(KEY)) {
      const t = setTimeout(() => setShow(true), 1200)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = (mode: 'all' | 'necessary') => {
    localStorage.setItem(KEY, mode)
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-2xl"
        >
          <div className="glass flex flex-col items-start gap-4 rounded-3xl p-5 shadow-2xl sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-soft">
              Мы используем файлы cookie, чтобы сайт работал лучше. Продолжая, вы
              соглашаетесь с их использованием.
            </p>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => accept('necessary')} className="btn-ghost px-4 py-2.5 text-sm">
                Только необходимые
              </button>
              <button onClick={() => accept('all')} className="btn-primary px-4 py-2.5 text-sm">
                Принять
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
