'use client'

import { motion } from 'framer-motion'

interface SkeletonLoaderProps {
  count?: number
  type?: 'card' | 'table-row' | 'chart' | 'text'
}

export function SkeletonLoader({ count = 3, type = 'card' }: SkeletonLoaderProps) {
  const variants = {
    loading: { opacity: [0.3, 0.6, 0.3] },
  }

  if (type === 'card') {
    return (
      <div className="space-y-6">
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            animate="loading"
            variants={variants}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="bg-muted rounded-2xl h-32"
          />
        ))}
      </div>
    )
  }

  if (type === 'table-row') {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            animate="loading"
            variants={variants}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex items-center gap-4 p-4 bg-muted rounded-lg"
          >
            <div className="w-10 h-10 rounded bg-muted-foreground/20" />
            <div className="flex-1">
              <div className="h-4 bg-muted-foreground/20 rounded w-1/3 mb-2" />
              <div className="h-3 bg-muted-foreground/20 rounded w-2/3" />
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  if (type === 'chart') {
    return (
      <motion.div
        animate="loading"
        variants={variants}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="bg-muted rounded-2xl h-64"
      />
    )
  }

  return (
    <motion.div
      animate="loading"
      variants={variants}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="space-y-3"
    >
      <div className="h-4 bg-muted rounded w-3/4" />
      <div className="h-4 bg-muted rounded w-2/3" />
      <div className="h-4 bg-muted rounded w-1/2" />
    </motion.div>
  )
}
