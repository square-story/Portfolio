'use client'

import { useReducedMotion } from 'motion/react'
import { DiaText } from '@/components/ui/dia-text'

export function InteractiveHeadline({ text }: { text: string }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) return <span>{text}</span>

  return <DiaText text={text} textColor="var(--foreground)" duration={1.2} once repeat={false} />
}
