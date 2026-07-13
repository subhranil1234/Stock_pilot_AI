'use client'

import { AppShell } from '@/components/app-shell'
import { KPICard } from '@/components/kpi-card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { motion } from 'framer-motion'
import { AlertTriangle, Package, TrendingDown, TrendingUp } from 'lucide-react'
import { useStoreContext } from '@/lib/store'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const stockTrendData = [
  { date: 'Jan 1', stock: 800 },
  { date: 'Jan 8', stock: 850 },
  { date: 'Jan 15', stock: 920 },
  { date: 'Jan 22', stock: 880 },
  { date: 'Jan 29', stock: 950 },
  { date: 'Feb 5', stock: 920 },
  { date: 'Feb 12', stock: 1045 },
]

export default function InventoryPage() {
  const { products } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading inventory...</p>
        </div>
      </AppShell>
    )
  }

  // Real calculations from store
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock < 20)
  const outOfStock = products.filter(p => p.stock === 0)

  // Category breakdown from real products
  const categoryMap: Record<string, number> = {}
  products.forEach(p => {
    categoryMap[p.category] = (categoryMap[p.category] || 0) + p.stock
  })
  const inventoryData = Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
    capacity: Math.ceil(value * 1.25) // 80% capacity utilization displayed
  }))

  const capacityPct = inventoryData.length > 0
    ? Math.round((totalStock / inventoryData.reduce((s, c) => s + c.capacity, 0)) * 100)
    : 0

  const handleReorder = (productName: string) => {
    toast.success(`Navigating to create a purchase order for "${productName}"`)
    router.push('/purchases')
  }

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventory Management</h1>
          <p className="text-foreground/60 mt-2">Track stock levels and manage your inventory</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Items"
            value={totalStock.toLocaleString()}
            change={8.2}
            icon={Package}
            color="teal"
            trend="up"
          />
          <KPICard
            title="Low Stock Items"
            value={String(lowStockItems.length)}
            change={lowStockItems.length > 0 ? -2 : 0}
            icon={AlertTriangle}
            color="orange"
            trend="down"
          />
          <KPICard
            title="Out of Stock"
            value={String(outOfStock.length)}
            change={outOfStock.length > 0 ? 100 : 0}
            icon={TrendingDown}
            color="navy"
            trend="down"
          />
          <KPICard
            title="Warehouse Capacity"
            value={`${capacityPct}%`}
            change={5.1}
            icon={TrendingUp}
            color="purple"
            trend="up"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Inventory by Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Inventory by Category</h3>
            {inventoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={inventoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="value" fill="#20b2aa" radius={[8, 8, 0, 0]} name="Stock" />
                  <Bar dataKey="capacity" fill="#e2e8f0" radius={[8, 8, 0, 0]} name="Capacity" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[250px] text-foreground/50 text-sm">
                No products added yet.
              </div>
            )}
          </motion.div>

          {/* Stock Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Stock Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stockTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Line type="monotone" dataKey="stock" stroke="#ff8c42" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Low Stock Alert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="text-orange-500" size={24} />
            <h3 className="text-lg font-semibold text-foreground">Low Stock Items</h3>
            {lowStockItems.length === 0 && outOfStock.length === 0 && (
              <span className="ml-auto text-sm text-green-600 font-medium">✓ All products have healthy stock levels</span>
            )}
          </div>

          {lowStockItems.length > 0 || outOfStock.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-foreground/70">Product</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-foreground/70">SKU</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-foreground/70">Current Stock</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-foreground/70">Threshold</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-foreground/70">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[...outOfStock, ...lowStockItems].map((item, index) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-muted transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{item.name}</td>
                      <td className="px-4 py-3 text-sm text-foreground/70">{item.sku}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`${item.stock === 0 ? 'text-red-600' : 'text-yellow-600'} font-semibold`}>
                          {item.stock} units
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground/70">20 units</td>
                      <td className="px-4 py-3 text-sm">
                        <button
                          onClick={() => handleReorder(item.name)}
                          className="px-3 py-1 bg-primary text-primary-foreground rounded text-xs font-semibold hover:shadow-md transition-all"
                        >
                          Reorder
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-foreground/50">
              No low-stock items at this time.
            </div>
          )}
        </motion.div>
      </div>
    </AppShell>
  )
}
