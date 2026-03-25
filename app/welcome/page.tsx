'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import StepSubject from './components/StepSubject'
import StepUpload from './components/StepUpload'
import StepProcessing from './components/StepProcessing'
import StepResults from './components/StepResults'
import StepPaywall from './components/StepPaywall'
import AuthModal from './components/AuthModal'
import SuccessPopup from './components/SuccessPopup'

// Flow: 1 Subject → 2 Upload → 3 Processing → 4 Results → (Make my own) → 5 Auth → 6 Success popup → 7 Paywall
type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7

export default function WelcomePage() {
  const [step, setStep] = useState<Step>(1)
  const [subject, setSubject] = useState('')
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup')

  const handleSubjectSelect = (s: string) => {
    setSubject(s)
    setStep(2)
  }

  const handleMakeMyOwn = () => setStep(5)
  const handleAuthSubmit = () => setStep(6)
  const handleSuccessDone = () => setStep(7)

  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {step === 1 && <StepSubject onNext={handleSubjectSelect} />}
        {step === 2 && (
          <StepUpload
            subject={subject}
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
          />
        )}
        {step === 3 && <StepProcessing onComplete={() => setStep(4)} />}
        {step === 4 && <StepResults subject={subject} onCTA={handleMakeMyOwn} />}
        {step === 5 && (
          <AuthModal
            subject={subject}
            authMode={authMode}
            onSetAuthMode={setAuthMode}
            onSubmit={handleAuthSubmit}
          />
        )}
        {step === 7 && <StepPaywall />}
      </div>

      {/* Success popup overlay */}
      <AnimatePresence>
        {step === 6 && (
          <SuccessPopup subject={subject} onDone={handleSuccessDone} />
        )}
      </AnimatePresence>
    </main>
  )
}
