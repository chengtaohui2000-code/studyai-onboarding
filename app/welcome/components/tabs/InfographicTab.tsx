'use client'

import { motion } from 'framer-motion'

export default function InfographicTab({ topic }: { topic: string }) {
  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      {/* Placeholder infographic using styled divs */}
      <div className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 space-y-4">
        {/* Title bar */}
        <div className="text-center">
          <div className="inline-block bg-indigo-500 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
            INFOGRAPHIC
          </div>
          <h3 className="font-semibold text-base">{topic}</h3>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: '3', label: 'Key Concepts' },
            { value: '9', label: 'Key Points' },
            { value: '12', label: 'Relations' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 p-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                {stat.value}
              </p>
              <p className="text-[10px] text-neutral-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual bars */}
        <div className="space-y-3 pt-2">
          {[
            { label: 'Section 1', width: '85%', color: 'bg-indigo-500' },
            { label: 'Section 2', width: '65%', color: 'bg-violet-500' },
            { label: 'Section 3', width: '45%', color: 'bg-purple-500' },
          ].map((bar, i) => (
            <motion.div
              key={bar.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12 }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-neutral-600 dark:text-neutral-400">
                  {bar.label}
                </span>
                <span className="text-xs text-neutral-400">{bar.width}</span>
              </div>
              <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${bar.color} rounded-full`}
                  initial={{ width: '0%' }}
                  animate={{ width: bar.width }}
                  transition={{ duration: 0.8, delay: 0.6 + i * 0.12, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom icon row */}
        <div className="flex justify-center gap-6 pt-2">
          {['📖', '🔗', '💡'].map((icon, i) => (
            <motion.div
              key={icon}
              className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-lg"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.1, type: 'spring', stiffness: 300 }}
            >
              {icon}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
