'use client'

import { useState } from 'react'
import { Lock, Download, FileJson } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'

export function PrivacySettings() {
  const { dataExportEnabled, gdprCompliance, privacyLevel, cookiePreferences, updatePrivacy } = useSettingsStore()
  const [exportEnabled, setExportEnabled] = useState(dataExportEnabled)
  const [gdprEnabled, setGdprEnabled] = useState(gdprCompliance)
  const [level, setLevel] = useState(privacyLevel)
  const [cookies, setCookies] = useState(cookiePreferences)

  const handleSave = () => {
    updatePrivacy({
      dataExportEnabled: exportEnabled,
      gdprCompliance: gdprEnabled,
      privacyLevel: level as 'public' | 'private' | 'custom',
      cookiePreferences: cookies,
    })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Lock size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Data & Privacy</h2>
      </div>
      <div className="space-y-6">
        {/* Data Export */}
        <div>
          <h3 className="font-medium text-foreground mb-3">Data Management</h3>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-muted/30 border border-border flex items-center justify-between">
              <div>
                <div className="font-medium text-foreground flex items-center gap-2">
                  <Download size={16} className="text-primary" />
                  Export Your Data
                </div>
                <p className="text-sm text-foreground/60 mt-1">Download all your data in JSON format</p>
              </div>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2">
                <FileJson size={16} />
                Export
              </button>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-lg bg-muted/30 border border-border cursor-pointer hover:bg-muted/40 transition-colors">
              <input
                type="checkbox"
                checked={exportEnabled}
                onChange={(e) => setExportEnabled(e.target.checked)}
                className="w-5 h-5 rounded border-border mt-0.5"
              />
              <div>
                <div className="font-medium text-foreground">Allow Data Export</div>
                <p className="text-sm text-foreground/60">Enable automatic data exports to external services</p>
              </div>
            </label>
          </div>
        </div>

        {/* Privacy Level */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Privacy Level</label>
          <div className="space-y-2">
            {(['public', 'private', 'custom'] as const).map((lvl) => (
              <label key={lvl} className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-muted/20 transition-colors">
                <input
                  type="radio"
                  name="privacy-level"
                  checked={level === lvl}
                  onChange={() => setLevel(lvl)}
                  className="w-4 h-4 rounded-full border-border"
                />
                <div>
                  <div className="font-medium text-foreground capitalize">{lvl}</div>
                  <p className="text-xs text-foreground/60">
                    {lvl === 'public'
                      ? 'Your profile is visible to everyone'
                      : lvl === 'private'
                        ? 'Your profile is only visible to you'
                        : 'Customize who can see your information'}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* GDPR Compliance */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <div className="font-medium text-foreground">GDPR Compliance</div>
              <p className="text-sm text-foreground/60">Ensure your data handling meets GDPR requirements</p>
            </div>
            <input
              type="checkbox"
              checked={gdprEnabled}
              onChange={(e) => setGdprEnabled(e.target.checked)}
              className="w-5 h-5 rounded border-border"
            />
          </label>
        </div>

        {/* Cookie Preferences */}
        <div>
          <h3 className="font-medium text-foreground mb-3">Cookie Preferences</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors">
              <input
                type="checkbox"
                checked={cookies.essential}
                disabled
                className="w-4 h-4 rounded border-border"
              />
              <div>
                <div className="font-medium text-foreground">Essential</div>
                <p className="text-xs text-foreground/60">Required for site functionality</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={cookies.analytics}
                onChange={(e) => setCookies({ ...cookies, analytics: e.target.checked })}
                className="w-4 h-4 rounded border-border"
              />
              <div>
                <div className="font-medium text-foreground">Analytics</div>
                <p className="text-xs text-foreground/60">Help us understand how you use our site</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/20 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={cookies.marketing}
                onChange={(e) => setCookies({ ...cookies, marketing: e.target.checked })}
                className="w-4 h-4 rounded border-border"
              />
              <div>
                <div className="font-medium text-foreground">Marketing</div>
                <p className="text-xs text-foreground/60">Personalize your experience with ads</p>
              </div>
            </label>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Privacy Settings
        </button>
      </div>
    </motion.div>
  )
}
