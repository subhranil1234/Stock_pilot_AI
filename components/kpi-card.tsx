'use client'

import { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'

interface KPICardProps {
  title: string
  value: string | number
  change?: number
  icon?: LucideIcon
  color?: 'teal' | 'navy' | 'orange' | 'purple'
  trend?: 'up' | 'down'
}

const colorMap = {
  teal: 'from-teal-500/20 to-teal-600/20 border-teal-500/20',
  navy: 'from-blue-500/20 to-blue-600/20 border-blue-500/20',
  orange: 'from-orange-500/20 to-orange-600/20 border-orange-500/20',
  purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/20',
}

const iconColorMap = {
  teal: 'text-teal-600 dark:text-teal-400',
  navy: 'text-blue-600 dark:text-blue-400',
  orange: 'text-orange-600 dark:text-orange-400',
  purple: 'text-purple-600 dark:text-purple-400',
}

export function KPICard({
  title,
  value,
  change,
  icon: Icon,
  color = 'teal',
  trend = 'up',
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className={`bg-gradient-to-br ${colorMap[color]} border rounded-2xl p-6 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow duration-200`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-bold text-foreground mt-3 mb-2">{value}</h3>
          {change !== undefined && (
            <p className={`text-xs font-medium ${trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {trend === 'up' ? '↑' : '↓'} {Math.abs(change)}% vs last month
            </p>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl bg-white/60 dark:bg-black/30 flex-shrink-0 ${iconColorMap[color]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </motion.div>
  )
}
