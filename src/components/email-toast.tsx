import { useEffect, useRef, useState } from 'react'
import { Check, Mail, X } from 'lucide-react'
import type { Locale } from '../data/resume'
import { ui } from '../data/ui'
import { emailCopiedEvent } from '../lib/email'
import type { EmailCopiedDetail } from '../lib/email'

type ToastState = EmailCopiedDetail & { key: number }

function EmailToast({ lang }: { lang: Locale }) {
  const labels = ui[lang].emailToast
  const [toast, setToast] = useState<ToastState | null>(null)
  const timerRef = useRef<number | undefined>(undefined)
  const keyRef = useRef(0)

  useEffect(() => {
    function handleCopied(event: Event) {
      const detail = (event as CustomEvent<EmailCopiedDetail>).detail
      keyRef.current += 1
      setToast({ ...detail, key: keyRef.current })
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setToast(null), 5200)
    }

    window.addEventListener(emailCopiedEvent, handleCopied)
    return () => {
      window.removeEventListener(emailCopiedEvent, handleCopied)
      window.clearTimeout(timerRef.current)
    }
  }, [])

  if (!toast) return null

  return (
    <div
      key={toast.key}
      role="status"
      aria-live="polite"
      className="emailToast no-print fixed bottom-5 left-1/2 z-[70] w-[min(92vw,26rem)] overflow-hidden rounded-2xl border border-ivory-300 bg-espresso-900 px-4 py-3.5 text-ivory-50 shadow-[0_24px_60px_-20px_rgba(34,24,18,0.7)]"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-clay-400 text-espresso-950">
          {toast.copied ? (
            <Check aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Mail aria-hidden="true" className="h-4 w-4" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ivory-50">
            {toast.copied ? labels.copiedTitle : labels.failedTitle}
          </p>
          <p className="mt-0.5 text-xs leading-5 text-ivory-100/75">
            {toast.copied ? labels.copiedDetail : labels.failedDetail}
          </p>
          <p className="mt-1.5 rounded-lg bg-white/10 px-2 py-1 font-mono text-xs break-all text-clay-200 select-all">
            {toast.email}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setToast(null)}
          aria-label={labels.close}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ivory-100/60 transition-colors hover:bg-white/10 hover:text-ivory-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-200"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <span aria-hidden="true" className="emailToastProgress" />
    </div>
  )
}

export { EmailToast }
