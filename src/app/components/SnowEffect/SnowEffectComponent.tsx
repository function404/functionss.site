'use client'

import React, { memo } from 'react'

import styles from '^/app/components/SnowEffect/SnowEffectComponent.module.css'
import { useSnowEffectRules } from '^/app/components/SnowEffect/SnowEffectComponent.rules'

interface SnowEffectComponentProps {
  enabled?: boolean
}

export const SnowEffectComponent = memo(function SnowEffectComponent({
  enabled = true,
}: SnowEffectComponentProps) {
  const { shouldRender, flakes } = useSnowEffectRules(enabled)

  if (!shouldRender) {
    return null
  }

  return (
    <div className={styles.snowOverlay} aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`${styles.snowflake} ${styles[flake.variant]}`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </div>
  )
})
