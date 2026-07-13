'use client'

import { useState } from 'react'
import { Bell } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'

export function NotificationSettings() {
  const { lowStockAlerts, orderNotifications, weeklyReports, systemUpdates, updateProfile } = useSettingsStore()
  const [lowStock, setLowStock] = useState(lowStockAlerts)
  const [orders, setOrders] = useState(orderNotifications)
  const [reports, setReports] = useState(weeklyReports)
  const [updates, setUpdates] = useState(systemUpdates)

  const handleSave = () => {
    updateProfile({
      lowStockAlerts: lowStock,
      orderNotifications: orders,
      weeklyReports: reports,
      systemUpdates: updates,
    })
  }

  const notificationOptions = [
    {
      id: 'lowStock',
      label: 'Low Stock Alerts',
      description: 'Get notified when inventory levels are low',
      value: lowStock,
      onChange: setLowStock,
    },
    {
      id: 'orders',
      label: 'Order Notifications',
      description: 'Receive alerts for new orders and updates',
      value: orders,
      onChange: setOrders,
    },
    {
      id: 'reports',
      label: 'Weekly Reports',
      description: 'Get a summary of your business performance',
      value: reports,
      onChange: setReports,
    },
    {
      id: 'updates',
      label: 'System Updates',
      description: 'Be notified about new features and maintenance',
      value: updates,
      onChange: setUpdates,
    },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Bell size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
      </div>
      <div className="space-y-3">
        {notificationOptions.map((option) => (
          <label
            key={option.id}
            className="flex items-start gap-3 p-4 rounded-lg border border-border hover:bg-muted/20 transition-colors cursor-pointer"
          >
            <input
              type="checkbox"
              checked={option.value}
              onChange={(e) => option.onChange(e.target.checked)}
              className="w-5 h-5 rounded border-border mt-0.5"
            />
            <div>
              <div className="font-medium text-foreground">{option.label}</div>
              <p className="text-sm text-foreground/60">{option.description}</p>
            </div>
          </label>
        ))}

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Notification Settings
        </button>
      </div>
    </motion.div>
  )
}
