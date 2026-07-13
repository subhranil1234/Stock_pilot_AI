'use client'

import { useState } from 'react'
import { Globe } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export function RegionalSettings() {
  const { timezone, taxRegion, complianceRegion, updateRegional } = useSettingsStore()
  const [tz, setTz] = useState(timezone)
  const [taxReg, setTaxReg] = useState(taxRegion)
  const [compReg, setCompReg] = useState(complianceRegion)

  const handleSave = () => {
    updateRegional({
      timezone: tz,
      taxRegion: taxReg,
      complianceRegion: compReg,
    })
    toast.success('Regional settings saved successfully!')
  }

  const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Australia/Sydney',
  ]

  const regions = ['US', 'EU', 'UK', 'CA', 'AU', 'JP', 'Other']

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Globe size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Regional Settings</h2>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Timezone</label>
          <select
            value={tz}
            onChange={(e) => setTz(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {timezones.map((tzn) => (
              <option key={tzn} value={tzn}>
                {tzn}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Tax Region</label>
          <select
            value={taxReg}
            onChange={(e) => setTaxReg(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="US-NY">New York - US</option>
            <option value="US-CA">California - US</option>
            <option value="US-TX">Texas - US</option>
            <option value="EU-DE">Germany - EU</option>
            <option value="EU-FR">France - EU</option>
            <option value="UK-GB">United Kingdom</option>
            <option value="CA-ON">Ontario - Canada</option>
            <option value="AU-NSW">New South Wales - Australia</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Compliance Region</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {regions.map((reg) => (
              <button
                key={reg}
                onClick={() => setCompReg(reg)}
                className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                  compReg === reg ? 'border-primary bg-primary/10' : 'border-border hover:border-border/80'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <p className="text-sm text-foreground/60">
            Your regional settings affect tax calculations, data privacy compliance, and reporting requirements.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Regional Settings
        </button>
      </div>
    </motion.div>
  )
}
