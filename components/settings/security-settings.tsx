'use client'

import { useState } from 'react'
import { Shield, Eye, EyeOff } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'

export function SecuritySettings() {
  const { twoFactorEnabled, loginHistory, connectedDevices, updateSecurity } = useSettingsStore()
  const [twoFactorEnabled2, setTwoFactorEnabled] = useState(twoFactorEnabled)
  const [showPassword, setShowPassword] = useState(false)

  const handleSave = () => {
    updateSecurity({ twoFactorEnabled: twoFactorEnabled2 })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Shield size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Security</h2>
      </div>
      <div className="space-y-6">
        {/* Two Factor Authentication */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-medium text-foreground">Two-Factor Authentication</h3>
              <p className="text-sm text-foreground/60">Add an extra layer of security to your account</p>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={twoFactorEnabled2}
                onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                className="w-5 h-5 rounded border-border"
              />
            </label>
          </div>
        </div>

        {/* Password Change */}
        <div>
          <h3 className="font-medium text-foreground mb-3">Change Password</h3>
          <div className="space-y-3">
            <div className="relative">
              <label className="block text-sm font-medium text-foreground mb-2">Current Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">New Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Login History */}
        <div>
          <h3 className="font-medium text-foreground mb-3">Recent Login Activity</h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {loginHistory.map((entry, idx) => (
              <div key={idx} className="p-3 bg-muted/30 rounded-lg border border-border text-sm">
                <div className="font-medium text-foreground">{entry.device}</div>
                <div className="text-foreground/60 text-xs">
                  {entry.date} • IP: {entry.ip}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connected Devices */}
        <div>
          <h3 className="font-medium text-foreground mb-3">Connected Devices</h3>
          <div className="space-y-2">
            {connectedDevices.map((device, idx) => (
              <div key={idx} className="p-3 bg-muted/30 rounded-lg border border-border flex items-center justify-between">
                <div className="text-sm">
                  <div className="font-medium text-foreground">{device.name}</div>
                  <div className="text-foreground/60 text-xs">Last active: {device.lastActive}</div>
                </div>
                <button className="px-3 py-1 text-sm text-red-600 hover:bg-red-600/10 rounded transition-colors">
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Security Settings
        </button>
      </div>
    </motion.div>
  )
}
