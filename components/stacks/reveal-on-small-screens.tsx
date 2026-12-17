'use client'

import { useEffect, useRef } from 'react'

export function RevealOnSmallScreens({ trigger, children }: { trigger?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trigger || !ref.current) return
    if (window.matchMedia('(min-width: 1024px)').matches) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ref.current.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [trigger])

  return (
    <div ref={ref} className="scroll-mt-4 lg:sticky lg:top-6">
      {children}
    </div>
  )
}
