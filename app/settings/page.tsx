'use client'

import { useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { motion } from 'framer-motion'
import { Settings, Save, AlertTriangle } from 'lucide-react'
import { ProfileSettings } from '@/components/settings/profile-settings'
import { ThemeSettings } from '@/components/settings/theme-settings'
import { BusinessSettings } from '@/components/settings/business-settings'
import { PaymentSettings } from '@/components/settings/payment-settings'
import { SecuritySettings } from '@/components/settings/security-settings'
import { IntegrationSettings } from '@/components/settings/integration-settings'
import { PrivacySettings } from '@/components/settings/privacy-settings'
import { EmailSettings } from '@/components/settings/email-settings'
import { RegionalSettings } from '@/components/settings/regional-settings'
import { AdvancedSettings } from '@/components/settings/advanced-settings'
import { NotificationSettings } from '@/components/settings/notification-settings'
import { useSettingsStore } from '@/lib/store/settings'
import { useStoreContext } from '@/lib/store'
import { useRouter } from 'next/navigation'

export default function SettingsPage() {
  const { resetSettings } = useSettingsStore()
  const { resetAllData } = useStoreContext()
  const router = useRouter()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  return (
    <AppShell>
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-foreground/60 mt-2">Manage your account and application settings</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl p-8"
        >
          <div className="space-y-8">
            {/* Profile Settings */}
            <ProfileSettings />

            {/* Theme Settings */}
            <ThemeSettings />

            {/* Business Information */}
            <BusinessSettings />

            {/* Payment & Billing */}
            <PaymentSettings />

            {/* Security */}
            <SecuritySettings />

            {/* Integrations */}
            <IntegrationSettings />

            {/* Data & Privacy */}
            <PrivacySettings />

            {/* Email Preferences */}
            <EmailSettings />

            {/* Regional Settings */}
            <RegionalSettings />

            {/* Advanced Settings */}
            <AdvancedSettings />

            {/* Notifications */}
            <NotificationSettings />

            {/* Danger Zone */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-6">
              <h2 className="text-xl font-semibold text-red-600 mb-4">Danger Zone</h2>
              <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-foreground mb-4">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Delete Account
                </button>
              </div>
            </motion.div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              >
                <div className="bg-card border border-border rounded-2xl p-6 max-w-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle size={24} className="text-red-600" />
                    <h3 className="text-xl font-bold text-foreground">Delete Account</h3>
                  </div>
                  <p className="text-sm text-foreground/60 mb-6">
                    This action cannot be undone. All your data will be permanently deleted.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg font-medium transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        resetAllData()
                        resetSettings()
                        setShowDeleteConfirm(false)
                        router.push('/')
                      }}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AppShell>
  )
}
