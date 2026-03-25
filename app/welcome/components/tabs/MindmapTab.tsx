'use client'

import { motion } from 'framer-motion'

interface MindmapData {
  center: string
  branches: { label: string; leaves: string[] }[]
}

export default function MindmapTab({ data }: { data: MindmapData }) {
  // Layout constants
  const cx = 260
  const cy = 160
  const branchRadius = 140
  const leafRadius = 80

  const branchCount = data.branches.length
  const branchAngleStep = Math.PI / (branchCount + 1)

  return (
    <div className="flex justify-center">
      <svg viewBox="0 0 520 320" className="w-full max-w-md">
        {data.branches.map((branch, bi) => {
          // Alternate left/right placement
          const side = bi % 2 === 0 ? -1 : 1
          const angle = (bi + 1) * branchAngleStep
          const bx = cx + side * branchRadius * Math.cos(angle * 0.4 + 0.3)
          const by = cy - branchRadius * Math.cos(angle) + branchRadius * 0.6

          return (
            <g key={branch.label}>
              {/* Line from center to branch */}
              <motion.line
                x1={cx}
                y1={cy}
                x2={bx}
                y2={by}
                stroke="#a5b4fc"
                strokeWidth={1.5}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: bi * 0.15 }}
              />

              {/* Branch node */}
              <motion.g
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + bi * 0.15 }}
              >
                <rect
                  x={bx - 45}
                  y={by - 15}
                  width={90}
                  height={30}
                  rx={6}
                  fill="#e0e7ff"
                />
                <text
                  x={bx}
                  y={by + 4}
                  textAnchor="middle"
                  fill="#4338ca"
                  fontSize={11}
                  fontWeight={500}
                >
                  {branch.label}
                </text>
              </motion.g>

              {/* Leaves */}
              {branch.leaves.map((leaf, li) => {
                const leafAngle = ((li - (branch.leaves.length - 1) / 2) * 0.5)
                const lx = bx + side * leafRadius * 0.9
                const ly = by + (li - (branch.leaves.length - 1) / 2) * 35

                return (
                  <g key={leaf}>
                    <motion.line
                      x1={bx + side * 45}
                      y1={by}
                      x2={lx}
                      y2={ly}
                      stroke="#c7d2fe"
                      strokeWidth={1}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.4 + bi * 0.15 + li * 0.08 }}
                    />
                    <motion.g
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + bi * 0.15 + li * 0.08 }}
                    >
                      <rect
                        x={lx - 35}
                        y={ly - 10}
                        width={70}
                        height={20}
                        rx={4}
                        fill="#f5f5f5"
                        stroke="#e5e5e5"
                        strokeWidth={1}
                      />
                      <text
                        x={lx}
                        y={ly + 4}
                        textAnchor="middle"
                        fill="#737373"
                        fontSize={9}
                      >
                        {leaf}
                      </text>
                    </motion.g>
                  </g>
                )
              })}
            </g>
          )
        })}

        {/* Center node (rendered last to be on top) */}
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <rect
            x={cx - 60}
            y={cy - 18}
            width={120}
            height={36}
            rx={8}
            fill="#6366f1"
          />
          <text
            x={cx}
            y={cy + 5}
            textAnchor="middle"
            fill="white"
            fontSize={11}
            fontWeight={500}
          >
            {data.center}
          </text>
        </motion.g>
      </svg>
    </div>
  )
}
