'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Card {
  q: string
  a: string
}

export default function FlashcardTab({ cards }: { cards: Card[] }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const goTo = (next: number) => {
    setFlipped(false)
    setIndex(next)
  }

  return (
    <div className="flex flex-col items-center">
      {/* Card */}
      <div
        className="relative w-full h-52 cursor-pointer perspective-[800px]"
        onClick={() => setFlipped(!flipped)}
      >
        <div className={`card-inner relative w-full h-full ${flipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div className="card-front rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 flex flex-col items-center justify-center text-center">
            <p className="text-base font-medium mb-3">{cards[index].q}</p>
            <p className="text-xs text-neutral-400">Click to flip</p>
          </div>
          {/* Back */}
          <div className="card-back rounded-xl bg-indigo-500 text-white p-6 flex items-center justify-center text-center">
            <p className="text-sm leading-relaxed">{cards[index].a}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={() => goTo(Math.max(0, index - 1))}
          disabled={index === 0}
          className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-sm text-neutral-500">
          {index + 1} / {cards.length}
        </span>
        <button
          onClick={() => goTo(Math.min(cards.length - 1, index + 1))}
          disabled={index === cards.length - 1}
          className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
