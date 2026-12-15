'use client'

import { useState, type KeyboardEvent, type ReactNode } from 'react'
import styles from './StackedCardDeck.module.css'

export type DeckPosition = '0' | '1' | '2' | 'out' | 'hidden'

export interface DeckItemHelpers {
  index: number
  count: number
  isFront: boolean
  /** Move to the next item (cycle) or pop/advance in queue mode. */
  advance: () => void
  /** Move to the previous item (cycle mode). */
  previous: () => void
}

export interface StackedCardDeckProps<T> {
  items: readonly T[]
  getKey: (item: T, index: number) => string | number
  renderItem: (item: T, helpers: DeckItemHelpers) => ReactNode
  /** Accessible label for the deck region. */
  label: string
  /**
   * - `cycle`: browse back and forth infinitely with Prev/Next + Arrow keys (default).
   * - `queue`: dashboard triage stack where the caller removes items from `items` or advances through a queue.
   */
  mode?: 'cycle' | 'queue'
  /** Optional custom empty state when `items` is empty. */
  emptyState?: ReactNode
  /** Optional className to override CSS custom properties (e.g. `--deck-height`, `--deck-card-bg`). */
  className?: string
  /** Optional callback whenever the active index changes. */
  onIndexChange?: (index: number) => void
  /** Hide built-in prev/next controls (useful when cards supply their own Approve/Skip actions). */
  hideControls?: boolean
}

export function deckPosition(index: number, front: number, count: number, mode: 'cycle' | 'queue'): DeckPosition {
  if (count <= 0) return 'hidden'
  if (mode === 'queue') {
    const diff = index - front
    if (diff === 0) return '0'
    if (diff === 1) return '1'
    if (diff === 2) return '2'
    if (diff === -1) return 'out'
    return 'hidden'
  }
  const offset = (index - front + count) % count
  if (offset <= 2) return String(offset) as DeckPosition
  return offset === count - 1 ? 'out' : 'hidden'
}

export function StackedCardDeck<T>({
  items,
  getKey,
  renderItem,
  label,
  mode = 'cycle',
  emptyState = null,
  className,
  onIndexChange,
  hideControls = false,
}: StackedCardDeckProps<T>) {
  const [front, setFront] = useState(0)
  const count = items.length
  const safeFront = count > 0 ? Math.min(front, count - 1) : 0

  const step = (by: number) => {
    if (count < 2 && mode === 'cycle') return
    const next =
      mode === 'cycle'
        ? (safeFront + by + count) % count
        : Math.max(0, Math.min(count - 1, safeFront + by))
    setFront(next)
    onIndexChange?.(next)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count < 2) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    }
  }

  if (count === 0) {
    return emptyState ? <div className={className ? `${styles.empty} ${className}` : styles.empty}>{emptyState}</div> : null
  }

  const showControls = !hideControls && count > 1
  const remaining = count - safeFront

  return (
    <div className={className ? `${styles.deckStage} ${className}` : styles.deckStage}>
      <div
        className={styles.deck}
        role="region"
        aria-roledescription="stacked card deck"
        aria-label={label}
        tabIndex={count > 1 ? 0 : undefined}
        onKeyDown={onKeyDown}
      >
        {items.map((item, index) => {
          const position = deckPosition(index, safeFront, count, mode)
          const isFront = position === '0'
          return (
            <article
              key={getKey(item, index)}
              className={styles.deckCard}
              data-pos={position}
              aria-hidden={!isFront}
              inert={!isFront}
            >
              <div className={styles.cardInner}>
                {renderItem(item, {
                  index,
                  count,
                  isFront,
                  advance: () => step(1),
                  previous: () => step(-1),
                })}
              </div>
            </article>
          )
        })}
      </div>

      {showControls ? (
        <div className={styles.deckControls}>
          <p className={styles.count} aria-live="polite" aria-atomic="true">
            {mode === 'queue' ? `${remaining} in queue` : `${safeFront + 1} / ${count}`}
          </p>
          <button
            type="button"
            className={styles.arrow}
            aria-label="Previous item"
            disabled={mode === 'queue' && safeFront === 0}
            onClick={() => step(-1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3.5L5.5 8 10 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            aria-label="Next item"
            disabled={mode === 'queue' && safeFront >= count - 1}
            onClick={() => step(1)}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  )
}
