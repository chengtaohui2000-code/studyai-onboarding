'use client'

import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'

const features = [
  'Unlimited file uploads (PDF, PPT, audio)',
  'All 5 output formats: Notes, Mindmap, Flashcard, Infographic, Podcast',
  'Export & share in any format',
  'Priority AI processing speed',
]

export default function StepPaywall() {
  return (
    <div className="text-center">
      {/* Icon */}
      <motion.div
        className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 mb-4"
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <Sparkles className="w-7 h-7 text-indigo-500" />
      </motion.div>

      <h1 className="text-2xl font-medium mb-2">Go Pro</h1>
      <p className="text-sm text-neutral-500 mb-6">
        Unlock unlimited uploads and all output formats
      </p>

      {/* Feature list */}
      <motion.ul
        className="text-left space-y-3 mb-8"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {features.map((f) => (
          <motion.li
            key={f}
            className="flex items-start gap-3 text-sm"
            variants={{
              hidden: { opacity: 0, x: -12 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
            <span>{f}</span>
          </motion.li>
        ))}
      </motion.ul>

      {/* Plan cards */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 text-left">
          <p className="text-xs text-neutral-500 mb-1">Monthly</p>
          <p className="text-lg font-semibold">
            $9.99<span className="text-xs font-normal text-neutral-400">/mo</span>
          </p>
        </div>
        <div className="flex-1 rounded-xl border-2 border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 p-4 text-left relative shadow-sm">
          <span className="absolute -top-2.5 right-3 text-[10px] font-semibold bg-indigo-500 text-white px-2 py-0.5 rounded-full">
            Save 40%
          </span>
          <p className="text-xs text-neutral-500 mb-1">Yearly</p>
          <p className="text-lg font-semibold">
            $5.99<span className="text-xs font-normal text-neutral-400">/mo</span>
          </p>
        </div>
      </div>

      {/* CTA */}
      <motion.button
        className="w-full rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white py-3 text-sm font-medium transition-colors mb-3"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Start 7-day free trial &rarr;
      </motion.button>

      <p className="text-xs text-neutral-400">
        Cancel anytime. No charge during trial.
      </p>
    </div>
  )
}
