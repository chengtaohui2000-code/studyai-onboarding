'use client'

import { subjects } from '../data'
import StepIndicator from './StepIndicator'

export default function StepSubject({ onNext }: { onNext: (subject: string) => void }) {
  return (
    <div>
      <StepIndicator current={1} />
      <h1 className="text-2xl font-medium mb-2">What&apos;s your major?</h1>
      <p className="text-sm text-neutral-500 mb-6">
        We&apos;ll show study content tailored to your field
      </p>

      <div className="grid grid-cols-3 gap-3">
        {subjects.map((s) => (
          <button
            key={s.id}
            onClick={() => onNext(s.id)}
            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-4 text-center cursor-pointer hover:border-indigo-400 hover:shadow-sm hover:scale-105 active:scale-95 transition-all"
          >
            <span className="text-xl block mb-1.5">{s.icon}</span>
            <span className="text-[11px] font-medium leading-tight block text-neutral-700 dark:text-neutral-300">
              {s.label}
            </span>
          </button>
        ))}
      </div>

      <p className="text-xs text-neutral-400 text-center mt-6">
        No sign-up required &mdash; try the full experience now
      </p>
    </div>
  )
}
