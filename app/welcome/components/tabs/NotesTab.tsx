'use client'

import { motion } from 'framer-motion'

interface Section {
  heading: string
  points: string[]
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

export default function NotesTab({ sections }: { sections: Section[] }) {
  return (
    <motion.div
      className="space-y-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {sections.map((section) => (
        <motion.div key={section.heading} variants={item}>
          <h3 className="font-medium text-base mb-2">{section.heading}</h3>
          <ul className="space-y-1">
            {section.points.map((point) => (
              <li
                key={point}
                className="text-sm text-neutral-600 dark:text-neutral-400 flex gap-2"
              >
                <span className="text-neutral-400 select-none">&#8226;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  )
}
