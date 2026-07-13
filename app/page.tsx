'use client'

import { AppShell } from '@/components/app-shell'
import { KPICard } from '@/components/kpi-card'
import { SalesChart, RevenueChart } from '@/components/sales-chart'
import { TrendingUp, ShoppingCart, Package, DollarSign } from 'lucide-react'
import { useStoreContext } from '@/lib/store'
import { useEffect, useState } from 'react'

/** Returns a human-readable relative time string without external libs */
function formatRelativeTime(dateStr: string): string {
  const now = Date.now()
  const then = new Date(dateStr).getTime()
  const diffMs = now - then
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays === 1) return 'Yesterday'
  return `${diffDays}d ago`
}

export default function Dashboard() {
  const { invoices, products, customers } = useStoreContext()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // ── Live KPI calculations (#10) ──────────────────────────────────────────
  const totalRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.amount, 0)

  const totalInvoices = invoices.length
  const totalProducts = products.length
  const activeCustomers = customers.filter((c) => c.status === 'active').length

  // ── Real Recent Activity — last 4 invoices sorted by date (#11, #38) ─────
  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4)

  // Status colour mapping
  const statusColour: Record<string, string> = {
    paid: 'text-green-600 dark:text-green-400',
    pending: 'text-yellow-600 dark:text-yellow-400',
    draft: 'text-foreground/50',
    overdue: 'text-red-600 dark:text-red-400',
  }

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-foreground/60 mt-2">Welcome back! Here&apos;s your business overview.</p>
        </div>

        {/* KPI Cards — Live Data (#10) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Revenue"
            value={mounted ? `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—'}
            change={20.1}
            icon={DollarSign}
            color="teal"
            trend="up"
          />
          <KPICard
            title="Total Invoices"
            value={mounted ? String(totalInvoices) : '—'}
            change={15.3}
            icon={ShoppingCart}
            color="navy"
            trend="up"
          />
          <KPICard
            title="Products"
            value={mounted ? String(totalProducts) : '—'}
            change={-2.1}
            icon={Package}
            color="orange"
            trend="down"
          />
          <KPICard
            title="Active Customers"
            value={mounted ? String(activeCustomers) : '—'}
            change={12.5}
            icon={TrendingUp}
            color="purple"
            trend="up"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesChart />
          <RevenueChart />
        </div>

        {/* Recent Activity — Real invoices (#11, #38) */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
            <span className="text-xs font-medium text-foreground/60 uppercase tracking-wider">
              Latest Invoices
            </span>
          </div>
          <div className="space-y-0 divide-y divide-border">
            {mounted && recentInvoices.length > 0 ? (
              recentInvoices.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0 hover:bg-muted/30 px-2 -mx-2 rounded transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary/20 to-secondary/30 flex-shrink-0 flex items-center justify-center text-xs font-bold text-secondary">
                    {inv.clientName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {inv.clientName}
                    </p>
                    <p className="text-xs text-foreground/60">
                      {inv.invoiceNumber} · {formatRelativeTime(inv.date)}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="text-sm font-semibold text-foreground">
                      ${inv.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    <span className={`text-xs font-medium capitalize ${statusColour[inv.status] ?? 'text-foreground/60'}`}>
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-foreground/50 py-8 text-center">
                {mounted ? 'No invoices yet. Create your first invoice to see activity here.' : 'Loading…'}
              </p>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
