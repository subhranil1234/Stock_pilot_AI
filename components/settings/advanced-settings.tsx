'use client'

import { useState } from 'react'
import { Sliders } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export function AdvancedSettings() {
  const { apiRateLimit, webhookRetries, dataRetentionDays, updateAdvanced } = useSettingsStore()
  const [rateLimit, setRateLimit] = useState(apiRateLimit)
  const [retries, setRetries] = useState(webhookRetries)
  const [retention, setRetention] = useState(dataRetentionDays)

  const handleSave = () => {
    updateAdvanced({
      apiRateLimit: rateLimit,
      webhookRetries: retries,
      dataRetentionDays: retention,
    })
    toast.success('Advanced settings saved successfully!')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Sliders size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Advanced Settings</h2>
      </div>
      <div className="space-y-6">
        {/* API Rate Limit */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-foreground">API Rate Limit</label>
            <span className="text-sm font-mono text-primary">{rateLimit} req/min</span>
          </div>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={rateLimit}
            onChange={(e) => setRateLimit(Number(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-foreground/60 mt-2">Maximum API requests per minute</p>
        </div>

        {/* Webhook Retries */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-foreground">Webhook Retry Attempts</label>
            <span className="text-sm font-mono text-primary">{retries}</span>
          </div>
          <div className="flex gap-2">
            {[1, 3, 5, 10].map((num) => (
              <button
                key={num}
                onClick={() => setRetries(num)}
                className={`px-4 py-2 rounded-lg border-2 transition-all font-medium ${
                  retries === num ? 'border-primary bg-primary/10' : 'border-border hover:border-border/80'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
          <p className="text-xs text-foreground/60 mt-2">Number of times to retry failed webhook deliveries</p>
        </div>

        {/* Data Retention */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-foreground">Data Retention Period</label>
            <span className="text-sm font-mono text-primary">{retention} days</span>
          </div>
          <input
            type="range"
            min="30"
            max="2555"
            step="30"
            value={retention}
            onChange={(e) => setRetention(Number(e.target.value))}
            className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-foreground/60 mt-2">How long to keep historical data before automatic deletion</p>
        </div>

        {/* Advanced Info Box */}
        <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-foreground">
            ⚠️ <span className="font-medium">Advanced Settings</span> can affect your application&apos;s performance and
            data retention. Modify these settings carefully.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Advanced Settings
        </button>
      </div>
    </motion.div>
  )
}
