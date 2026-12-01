import { useEffect, useState, type CSSProperties } from 'react'
import { CHAPTERS, type Chapter } from '../../chapters/registry'
import { site } from '../../site.config'
import { navigate } from '../../lib/hooks'
import styles from './ChapterMenu.module.css'

interface Props {
  currentId: string
  onPick?: () => void
}

const FOLD_KEY = `${site.storagePrefix}:menu-folded`

function readFolded() {
  try {
    return localStorage.getItem(FOLD_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Chapter list (lessons, then extra pages like the cheat sheet); pages without content yet are shown but disabled.
 * The list can be folded (button next to the heading, remembered in localStorage): folded, it shows only the
 * current chapter, so the "ในบทนี้" table of contents below moves up.
 */
export function ChapterMenu({ currentId, onPick }: Props) {
  const [folded, setFolded] = useState(readFolded)

  useEffect(() => {
    try {
      localStorage.setItem(FOLD_KEY, folded ? '1' : '0')
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [folded])

  const renderList = (all: Chapter[]) => {
    const items = folded ? all.filter((c) => c.id === currentId) : all
    return (
    <ul className={styles.list}>
      {items.map((c, i) => {
        const ready = Boolean(c.Content)
        const active = c.id === currentId
        const newPart = c.part && c.part !== items[i - 1]?.part
        return (
          <li key={c.id}>
            {newPart && (
              <div className={styles.part} style={c.accent ? ({ '--c': c.accent } as CSSProperties) : undefined}>
                {c.part}
              </div>
            )}
            <button
              className={`${styles.item} ${active ? styles.active : ''}`}
              disabled={!ready && !active}
              aria-current={active ? 'page' : undefined}
              onClick={() => {
                navigate(c.id)
                onPick?.()
              }}
            >
              <span className={styles.no} style={c.accent ? ({ '--c': c.accent } as CSSProperties) : undefined}>
                {c.no}
              </span>
              <span className={styles.text}>
                <span className={styles.title}>{c.subtitle}</span>
                {!ready && <span className={styles.soon}>เร็วๆ นี้</span>}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
    )
  }

  const lessons = CHAPTERS.filter((c) => c.group !== 'extra')
  const extras = CHAPTERS.filter((c) => c.group === 'extra')
  const showExtras = extras.length > 0 && (!folded || extras.some((c) => c.id === currentId))
  return (
    <nav aria-label="เลือกบท">
      <div className={styles.headRow}>
        <div className={styles.heading}>{site.lessonsHeading}</div>
        <button
          className={styles.fold}
          aria-expanded={!folded}
          title={folded ? 'แสดงทุกบท' : 'พับเก็บรายชื่อบท'}
          onClick={() => setFolded((f) => !f)}
        >
          {folded ? `แสดงทั้งหมด (${CHAPTERS.length})` : 'พับเก็บ'}
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden className={folded ? '' : styles.up}>
            <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {!folded || lessons.some((c) => c.id === currentId) ? renderList(lessons) : null}
      {showExtras && (
        <>
          <div className={`${styles.heading} ${styles.groupGap}`}>{site.extrasHeading}</div>
          {renderList(extras)}
        </>
      )}
    </nav>
  )
}
