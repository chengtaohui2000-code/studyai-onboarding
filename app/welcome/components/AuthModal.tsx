'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { getSubjectConfig } from '../data'

export default function AuthModal({
  subject,
  authMode,
  onSetAuthMode,
  onSubmit,
}: {
  subject: string
  authMode: 'signup' | 'login'
  onSetAuthMode: (mode: 'signup' | 'login') => void
  onSubmit: () => void
}) {
  const config = getSubjectConfig(subject)

  return (
    <div className="text-center">
      {/* Icon */}
      <div className="mb-4">
        <span className="text-3xl">{config.icon}</span>
      </div>

      <h2 className="font-medium text-xl mb-1">
        Create your free account
      </h2>
      <p className="text-sm text-neutral-500 mb-6">
        Save your {config.topicTitle} notes and unlock all features
      </p>

      {/* Toggle */}
      <div className="flex rounded-lg bg-neutral-100 dark:bg-neutral-800 p-1 mb-5">
        {(['signup', 'login'] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => onSetAuthMode(mode)}
            className={`flex-1 text-sm py-1.5 rounded-md transition-colors ${
              authMode === mode
                ? 'bg-white dark:bg-neutral-700 font-medium shadow-sm'
                : 'text-neutral-500'
            }`}
          >
            {mode === 'signup' ? 'Sign up' : 'Log in'}
          </button>
        ))}
      </div>

      {/* Google */}
      <button
        onClick={onSubmit}
        className="w-full flex items-center justify-center gap-2 rounded-lg border border-neutral-200 dark:border-neutral-700 py-2.5 text-sm font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors mb-4"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>

      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700" />
        <span className="text-xs text-neutral-400">or</span>
        <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-700" />
      </div>

      <input
        type="email"
        placeholder="Email address"
        className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent px-3 py-2.5 text-sm mb-3 outline-none focus:border-indigo-500 transition-colors"
      />

      <AnimatePresence>
        {authMode === 'signup' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <input
              type="password"
              placeholder="Create password"
              className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-transparent px-3 py-2.5 text-sm mb-3 outline-none focus:border-indigo-500 transition-colors"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onSubmit}
        className="w-full rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 text-sm font-medium transition-colors"
      >
        {authMode === 'signup' ? 'Sign up free' : 'Log in'}
      </button>
    </div>
  )
}
