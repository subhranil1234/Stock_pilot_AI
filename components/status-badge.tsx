'use client'

import { motion } from 'framer-motion'

type StatusType = 'paid' | 'pending' | 'draft' | 'shipped' | 'delivered' | 'cancelled' | 'active' | 'inactive' | 'processing'

interface StatusBadgeProps {
  status: StatusType
  label?: string
  animate?: boolean
}

const statusConfig: Record<StatusType, { bg: string; text: string; dot: string; darkBg: string; darkText: string }> = {
  paid: { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500', darkBg: 'dark:bg-green-900/30', darkText: 'dark:text-green-400' },
  pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', dot: 'bg-yellow-500', darkBg: 'dark:bg-yellow-900/30', darkText: 'dark:text-yellow-400' },
  draft: { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-500', darkBg: 'dark:bg-gray-800', darkText: 'dark:text-gray-400' },
  shipped: { bg: 'bg-blue-100', text: 'text-blue-800', dot: 'bg-blue-500', darkBg: 'dark:bg-blue-900/30', darkText: 'dark:text-blue-400' },
  delivered: { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500', darkBg: 'dark:bg-green-900/30', darkText: 'dark:text-green-400' },
  cancelled: { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500', darkBg: 'dark:bg-red-900/30', darkText: 'dark:text-red-400' },
  active: { bg: 'bg-emerald-100', text: 'text-emerald-800', dot: 'bg-emerald-500', darkBg: 'dark:bg-emerald-900/30', darkText: 'dark:text-emerald-400' },
  inactive: { bg: 'bg-slate-100', text: 'text-slate-800', dot: 'bg-slate-500', darkBg: 'dark:bg-slate-800', darkText: 'dark:text-slate-400' },
  processing: { bg: 'bg-purple-100', text: 'text-purple-800', dot: 'bg-purple-500', darkBg: 'dark:bg-purple-900/30', darkText: 'dark:text-purple-400' },
}

export function StatusBadge({ status, label, animate = false }: StatusBadgeProps) {
  const config = statusConfig[status as StatusType] || { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-500', darkBg: 'dark:bg-gray-800', darkText: 'dark:text-gray-400' }
  const displayLabel = label || String(status).charAt(0).toUpperCase() + String(status).slice(1)

  const content = (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${config.bg} ${config.text} ${config.darkBg} ${config.darkText} transition-all`}>
      <motion.span
        animate={animate ? { scale: [1, 1.2, 1] } : {}}
        transition={animate ? { duration: 2, repeat: Infinity } : {}}
        className={`w-2 h-2 rounded-full ${config.dot}`}
      />
      {displayLabel}
    </span>
  )

  return animate ? (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
      {content}
    </motion.div>
  ) : (
    content
  )
}
