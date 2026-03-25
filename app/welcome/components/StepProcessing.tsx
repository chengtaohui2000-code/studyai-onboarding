'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Loader2, Circle } from 'lucide-react'
import StepIndicator from './StepIndicator'

const steps = [
  'Identifying document structure...',
  'Extracting key concepts & definitions...',
  'Building knowledge hierarchy...',
  'Generating structured notes...',
  'Done!',
]

export default function StepProcessing({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= 4) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 700)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (currentStep === 4) {
      const timeout = setTimeout(onComplete, 600)
      return () => clearTimeout(timeout)
    }
  }, [currentStep, onComplete])

  const progress = Math.min(((currentStep + 1) / steps.length) * 100, 100)

  return (
    <div>
      <StepIndicator current={3} />
      <h1 className="text-2xl font-medium mb-6">Processing your study material</h1>

      <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-col gap-3">
        {steps.map((text, i) => {
          const done = i < currentStep
          const active = i === currentStep

          return (
            <div key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 flex items-center justify-center">
                {done ? (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <Check className="w-4 h-4 text-indigo-500" />
                  </motion.div>
                ) : active ? (
                  <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                ) : (
                  <Circle className="w-3 h-3 text-neutral-300 dark:text-neutral-700" />
                )}
              </div>

              {done || active ? (
                <motion.span
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`text-sm ${
                    done
                      ? 'text-neutral-500'
                      : 'text-neutral-900 dark:text-neutral-100 font-medium'
                  }`}
                >
                  {text}
                </motion.span>
              ) : (
                <span className="text-sm text-neutral-300 dark:text-neutral-700">{text}</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
