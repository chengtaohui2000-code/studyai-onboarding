'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { getSubjectConfig } from '../data'

export default function SuccessPopup({
  subject,
  onDone,
}: {
  subject: string
  onDone: () => void
}) {
  const config = getSubjectConfig(subject)

  // Auto-advance after 2.5s
  useEffect(() => {
    const timeout = setTimeout(onDone, 2500)
    return () => clearTimeout(timeout)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white dark:bg-neutral-900 rounded-2xl p-8 text-center max-w-xs w-full mx-4"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        {/* Success checkmark */}
        <motion.div
          className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.15 }}
        >
          <Check className="w-8 h-8 text-emerald-500" />
        </motion.div>

        <motion.h2
          className="text-lg font-medium mb-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          Notes saved!
        </motion.h2>

        <motion.p
          className="text-sm text-neutral-500"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          Your <span className="font-medium text-neutral-700 dark:text-neutral-300">{config.topicTitle}</span> notes
          are now in your dashboard
        </motion.p>

        {/* Loading dots */}
        <motion.div
          className="flex justify-center gap-1.5 mt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-neutral-300 dark:bg-neutral-600"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
