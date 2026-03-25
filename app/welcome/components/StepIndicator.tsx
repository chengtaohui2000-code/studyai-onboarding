export default function StepIndicator({ current, total = 4 }: { current: number; total?: number }) {
  return (
    <p className="text-xs text-neutral-400 uppercase tracking-widest mb-6">
      Step {current} of {total}
    </p>
  )
}
