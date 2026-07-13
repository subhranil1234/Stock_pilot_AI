'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'

export function EmailSettings() {
  const { emailFrequency, emailDigest, notificationEmails, marketingEmails, updateEmail } = useSettingsStore()
  const [frequency, setFrequency] = useState(emailFrequency)
  const [digest, setDigest] = useState(emailDigest)
  const [notifications, setNotifications] = useState(notificationEmails)
  const [marketing, setMarketing] = useState(marketingEmails)

  const handleSave = () => {
    updateEmail({
      emailFrequency: frequency as 'instant' | 'daily' | 'weekly' | 'never',
      emailDigest: digest,
      notificationEmails: notifications,
      marketingEmails: marketing,
    })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Mail size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Email Preferences</h2>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Email Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="instant">Instant</option>
            <option value="daily">Daily Digest</option>
            <option value="weekly">Weekly Digest</option>
            <option value="never">Never</option>
          </select>
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={digest}
              onChange={(e) => setDigest(e.target.checked)}
              className="w-4 h-4 rounded border-border mt-0.5"
            />
            <div>
              <div className="font-medium text-foreground">Email Digest</div>
              <p className="text-sm text-foreground/60">Receive a summary of your activity</p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="w-4 h-4 rounded border-border mt-0.5"
            />
            <div>
              <div className="font-medium text-foreground">Notification Emails</div>
              <p className="text-sm text-foreground/60">Get notified about important updates</p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors cursor-pointer">
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="w-4 h-4 rounded border-border mt-0.5"
            />
            <div>
              <div className="font-medium text-foreground">Marketing Emails</div>
              <p className="text-sm text-foreground/60">Receive information about new features and offers</p>
            </div>
          </label>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Email Preferences
        </button>
      </div>
    </motion.div>
  )
}
