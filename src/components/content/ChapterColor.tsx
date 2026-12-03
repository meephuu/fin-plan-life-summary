import type { CSSProperties, ReactNode } from 'react'
import { CHAPTERS } from '../../site.config'

/**
 * Recolours its content (headings, bold highlights, …) in a chapter's own accent colour,
 * e.g. on the key-points page: <ChapterColor no={1}> … </ChapterColor>
 */
export function ChapterColor({ no, children }: { no: number; children: ReactNode }) {
  const hex = CHAPTERS.find((c) => c.no === no)?.accent
  if (!hex) return <>{children}</>
  const style = {
    '--accent': hex,
    '--accent-soft': `color-mix(in srgb, ${hex} 14%, var(--surface))`,
  } as CSSProperties
  return <div style={style}>{children}</div>
}
