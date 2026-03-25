'use client'

import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getSubjectConfig } from '../data'
import NotesTab from './tabs/NotesTab'
import MindmapTab from './tabs/MindmapTab'
import FlashcardTab from './tabs/FlashcardTab'
import InfographicTab from './tabs/InfographicTab'

const tabs = [
  { id: 'notes', label: 'Notes' },
  { id: 'mindmap', label: 'Mindmap' },
  { id: 'flashcard', label: 'Flashcard' },
  { id: 'infographic', label: 'Infographic' },
]

export default function StepResults({
  subject,
  onCTA,
}: {
  subject: string
  onCTA: () => void
}) {
  const config = getSubjectConfig(subject)
  const [activeTab, setActiveTab] = useState('notes')
  const [pulsingTab, setPulsingTab] = useState<string | null>(null)
  const interactionRef = useRef(false)

  // Breathing animation: after 3s on each tab, pulse the next tab to guide switching
  useEffect(() => {
    interactionRef.current = false
    const currentIdx = tabs.findIndex((t) => t.id === activeTab)
    const nextIdx = (currentIdx + 1) % tabs.length
    if (nextIdx === currentIdx) return

    const timeout = setTimeout(() => {
      if (!interactionRef.current) {
        setPulsingTab(tabs[nextIdx].id)
      }
    }, 3000)

    return () => {
      clearTimeout(timeout)
      setPulsingTab(null)
    }
  }, [activeTab])

  const handleTabClick = (tabId: string) => {
    interactionRef.current = true
    setPulsingTab(null)
    setActiveTab(tabId)
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        <p className="text-xs text-neutral-400 mb-1">{config.label}</p>
        <h1 className="text-lg font-medium">{config.topicTitle}</h1>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 border-b border-neutral-200 dark:border-neutral-800 mb-4 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className="relative px-3 py-2 text-sm whitespace-nowrap shrink-0"
          >
            <span
              className={
                activeTab === tab.id
                  ? 'text-indigo-600 dark:text-indigo-400 font-medium'
                  : 'text-neutral-500'
              }
            >
              {tab.label}
            </span>

            {activeTab === tab.id && (
              <motion.div
                layoutId="tab-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
              />
            )}

            {pulsingTab === tab.id && (
              <motion.div
                className="absolute inset-0 rounded-lg bg-indigo-100 dark:bg-indigo-900/30"
                animate={{
                  opacity: [0, 0.6, 0],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'notes' && <NotesTab sections={config.notes} />}
            {activeTab === 'mindmap' && <MindmapTab data={config.mindmap} />}
            {activeTab === 'flashcard' && <FlashcardTab cards={config.flashcards} />}
            {activeTab === 'infographic' && <InfographicTab topic={config.topicTitle} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom CTA: "Make my own" */}
      <motion.button
        onClick={onCTA}
        className="mt-6 w-full rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white py-3.5 text-sm font-medium transition-colors"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Make my own &rarr;
      </motion.button>
    </div>
  )
}
