'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, X, ShoppingCart, CreditCard, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { useStoreContext } from '@/lib/store'

interface NotificationsCenterProps {
  isOpen: boolean
  onClose: () => void
}

const iconMap = {
  order: ShoppingCart,
  payment: CreditCard,
  inventory: AlertTriangle,
  task: CheckCircle,
  default: Clock,
}

export function NotificationsCenter({ isOpen, onClose }: NotificationsCenterProps) {
  const { products, invoices } = useStoreContext()
  const [readIds, setReadIds] = useState<string[]>([])
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  // Generate live notifications based on store state (#15)
  const generatedNotifications = useMemo(() => {
    const alerts: Array<{ id: string; title: string; message: string; type: string; timestamp: number }> = []
    
    // 1. Low Stock Alerts
    products.filter(p => p.stock > 0 && p.stock <= 10).forEach(p => {
      alerts.push({
        id: `low-stock-${p.id}`,
        title: 'Low Stock Alert',
        message: `${p.name} is running low (${p.stock} remaining)`,
        type: 'inventory',
        timestamp: Date.now() - 3600000,
      })
    })

    // 2. Out of Stock Alerts
    products.filter(p => p.stock === 0).forEach(p => {
      alerts.push({
        id: `out-stock-${p.id}`,
        title: 'Out of Stock',
        message: `${p.name} is completely out of stock`,
        type: 'inventory',
        timestamp: Date.now() - 7200000,
      })
    })

    // 3. Pending Invoices
    invoices.filter(i => i.status === 'pending').forEach(i => {
      alerts.push({
        id: `pending-inv-${i.id}`,
        title: 'Pending Invoice',
        message: `Invoice ${i.invoiceNumber} for ${i.clientName} is pending ($${i.amount})`,
        type: 'payment',
        timestamp: Date.now() - 86400000,
      })
    })

    // Sort by timestamp descending
    return alerts.sort((a, b) => b.timestamp - a.timestamp)
  }, [products, invoices])

  const notifications = generatedNotifications.map(n => ({
    ...n,
    read: readIds.includes(n.id)
  }))

  const filteredNotifications = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications
  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAsRead = (id: string) => {
    if (!readIds.includes(id)) {
      setReadIds([...readIds, id])
    }
  }

  const handleMarkAllAsRead = () => {
    setReadIds(generatedNotifications.map(n => n.id))
  }

  const handleDelete = (id: string) => {
    handleMarkAsRead(id) // For now, we just mark as read since they are computed live
  }

  const formatTime = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 1000 / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute top-16 right-0 w-96 max-h-96 bg-card border border-border rounded-2xl shadow-2xl z-50 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">Notifications</h3>
              {unreadCount > 0 && (
                <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-bold">
                  {unreadCount}
                </span>
              )}
            </div>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/30">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                filter === 'all' ? 'bg-primary text-primary-foreground' : 'text-foreground/60 hover:bg-muted'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                filter === 'unread' ? 'bg-primary text-primary-foreground' : 'text-foreground/60 hover:bg-muted'
              }`}
            >
              Unread
            </button>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="ml-auto text-xs text-secondary hover:text-secondary/80 transition-colors"
              >
                Mark all as read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {filteredNotifications.length > 0 ? (
              <div className="space-y-2 p-2">
                {filteredNotifications.map((notif) => {
                  const Icon = iconMap[notif.type as keyof typeof iconMap] || iconMap.default
                  return (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                        notif.read
                          ? 'bg-background border-border/50 hover:bg-muted'
                          : 'bg-secondary/10 border-secondary/30 hover:bg-secondary/15'
                      }`}
                      onClick={() => handleMarkAsRead(notif.id)}
                    >
                      <div className="flex gap-3">
                        <Icon className={`w-5 h-5 flex-shrink-0 mt-1 ${notif.read ? 'text-muted-foreground' : 'text-secondary'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-foreground">{notif.title}</p>
                          <p className="text-xs text-foreground/60 line-clamp-2">{notif.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{formatTime(notif.timestamp)}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(notif.id)
                          }}
                          className="p-1 hover:bg-muted rounded opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm py-8">
                {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
