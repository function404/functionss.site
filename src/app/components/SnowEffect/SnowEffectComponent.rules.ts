import { useEffect, useState } from 'react'

import { isChristmasSeason } from '^/app/utils/DateChristmas/DateChristmasUtils'

export type SnowVariant = 'variantA' | 'variantB' | 'variantC'

export interface SnowflakeItem {
  id: number
  left: string
  size: number
  opacity: number
  duration: number
  delay: number
  variant: SnowVariant
}

const DESKTOP_FLAKE_COUNT = 36
const MOBILE_FLAKE_COUNT = 20
const MOBILE_BREAKPOINT_PX = 768
const VARIANTS: SnowVariant[] = ['variantA', 'variantB', 'variantC']

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

function buildSnowflakes(count: number): SnowflakeItem[] {
  const flakes: SnowflakeItem[] = []

  for (let i = 0; i < count; i++) {
    const r1 = seededRandom(i + 1)
    const r2 = seededRandom(i + 101)
    const r3 = seededRandom(i + 201)
    const r4 = seededRandom(i + 301)

    const size = Math.round((4.5 + r1 * 5) * 10) / 10
    const duration = Math.round((9 + r2 * 8) * 10) / 10
    const delay = Math.round(-r3 * duration * 10) / 10
    const opacity = Math.round((0.4 + r4 * 0.5) * 100) / 100
    const left = `${Math.round((i / count) * 98 * 10 + r1 * 4) / 10}%`
    const variant = VARIANTS[i % VARIANTS.length]

    flakes.push({
      id: i,
      left,
      size,
      opacity,
      duration,
      delay,
      variant,
    })
  }

  return flakes
}

export const useSnowEffectRules = (enabled = true) => {
  const [isChristmas, setIsChristmas] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [flakes, setFlakes] = useState<SnowflakeItem[]>([])

  useEffect(() => {
    setIsChristmas(isChristmasSeason())

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(motionQuery.matches)

    const count =
      window.innerWidth < MOBILE_BREAKPOINT_PX
        ? MOBILE_FLAKE_COUNT
        : DESKTOP_FLAKE_COUNT
    setFlakes(buildSnowflakes(count))

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    motionQuery.addEventListener('change', handleMotionChange)
    return () => motionQuery.removeEventListener('change', handleMotionChange)
  }, [])

  const shouldRender =
    enabled && isChristmas && !prefersReducedMotion && flakes.length > 0

  return { shouldRender, flakes }
}
