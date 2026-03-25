'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, Check } from 'lucide-react'
import { getSubjectConfig } from '../data'
import StepIndicator from './StepIndicator'

type UploadState = 'default' | 'hover' | 'dragging' | 'complete'

export default function StepUpload({
  subject,
  onNext,
  onBack,
}: {
  subject: string
  onNext: () => void
  onBack: () => void
}) {
  const config = getSubjectConfig(subject)
  const [uploadState, setUploadState] = useState<UploadState>('default')
  const [progress, setProgress] = useState(0)

  // Simulate upload completion
  useEffect(() => {
    if (uploadState === 'complete') {
      const start = Date.now()
      const duration = 1200
      const tick = () => {
        const elapsed = Date.now() - start
        const pct = Math.min(elapsed / duration, 1)
        setProgress(pct * 100)
        if (pct < 1) {
          requestAnimationFrame(tick)
        }
      }
      requestAnimationFrame(tick)

      const timeout = setTimeout(() => {
        onNext()
      }, 1800)
      return () => clearTimeout(timeout)
    }
  }, [uploadState, onNext])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setUploadState('dragging')
  }, [])

  const handleDragLeave = useCallback(() => {
    setUploadState('default')
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setUploadState('complete')
  }, [])

  const handleClick = useCallback(() => {
    // Simulate file selection -> complete
    setUploadState('complete')
  }, [])

  const handleMouseEnter = useCallback(() => {
    if (uploadState === 'default') setUploadState('hover')
  }, [uploadState])

  const handleMouseLeave = useCallback(() => {
    if (uploadState === 'hover') setUploadState('default')
  }, [uploadState])

  return (
    <div>
      <StepIndicator current={2} />
      <h1 className="text-2xl font-medium mb-2">Upload your study material</h1>
      <p className="text-sm text-neutral-500 mb-6">
        Or use our preset: <span className="text-indigo-500 font-medium">{config.presetFile}</span>
      </p>

      {/* Drop zone */}
      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className={`
          relative rounded-2xl border-2 border-dashed p-8 flex flex-col items-center justify-center
          min-h-[200px] cursor-pointer transition-all duration-300
          ${uploadState === 'default' ? 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900' : ''}
          ${uploadState === 'hover' ? 'border-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30' : ''}
          ${uploadState === 'dragging' ? 'border-indigo-500 border-solid bg-indigo-50 dark:bg-indigo-950/50 scale-[1.02]' : ''}
          ${uploadState === 'complete' ? 'border-emerald-400 border-solid bg-emerald-50/50 dark:bg-emerald-950/30' : ''}
        `}
        animate={uploadState === 'dragging' ? { scale: 1.02 } : { scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <AnimatePresence mode="wait">
          {uploadState === 'default' && (
            <motion.div
              key="default"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Upload className="w-8 h-8 text-neutral-400 mb-3" />
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                Drag your file here
              </p>
              <p className="text-xs text-neutral-400">or click to browse</p>
            </motion.div>
          )}

          {uploadState === 'hover' && (
            <motion.div
              key="hover"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Upload className="w-10 h-10 text-indigo-500 mb-3" />
              </motion.div>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-1">
                Drop your file here
              </p>
              <p className="text-xs text-neutral-400">PDF, PPT, or audio files</p>
            </motion.div>
          )}

          {uploadState === 'dragging' && (
            <motion.div
              key="dragging"
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              >
                <FileText className="w-10 h-10 text-indigo-500 mb-3" />
              </motion.div>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                Release to upload
              </p>
            </motion.div>
          )}

          {uploadState === 'complete' && (
            <motion.div
              key="complete"
              className="flex flex-col items-center w-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.1 }}
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center mb-3">
                  <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
              </motion.div>
              <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                {config.presetFile}
              </p>
              {/* Progress bar */}
              <div className="w-48 h-1 bg-neutral-200 dark:bg-neutral-700 rounded-full mt-2 overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2">
                {progress < 100 ? 'Uploading...' : 'Done!'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Use preset link */}
      {uploadState !== 'complete' && (
        <motion.button
          onClick={handleClick}
          className="w-full mt-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/30 px-4 py-3 flex items-center gap-3 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <FileText className="w-5 h-5 text-indigo-500 shrink-0" />
          <div className="text-left">
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Use preset: {config.presetFile}
            </p>
            <p className="text-xs text-neutral-500">Click to try instantly</p>
          </div>
        </motion.button>
      )}

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={onBack}
          className="text-sm text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
        >
          &larr; Back
        </button>
        <div className="text-xs text-neutral-400">Supports PDF, PPT, audio</div>
      </div>
    </div>
  )
}
