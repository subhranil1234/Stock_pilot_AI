'use client'

import { AppShell } from '@/components/app-shell'
import { DataTable } from '@/components/data-table'
import { FilterBar } from '@/components/filter-bar'
import { StatusBadge } from '@/components/status-badge'
import { useStoreContext, Purchase } from '@/lib/store'
import { Plus, Download, Edit, Trash2, X } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

export default function PurchasesPage() {
  const { purchases, addPurchase, deletePurchase, suppliers } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Form states
  const [supplier, setSupplier] = useState('')
  const [items, setItems] = useState('1')
  const [total, setTotal] = useState('0')
  const [status, setStatus] = useState('processing')
  const [deliveryDate, setDeliveryDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0])

  useEffect(() => {
    setMounted(true)
  }, [])

  // Composable filters using useMemo (#13)
  const filteredPurchases = useMemo(() => {
    let result = purchases
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (purch) =>
          purch.id.toLowerCase().includes(q) ||
          purch.supplier.toLowerCase().includes(q)
      )
    }
    if (activeFilters.length > 0) {
      result = result.filter((purch) => activeFilters.includes(purch.status))
    }
    return result
  }, [purchases, searchQuery, activeFilters])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading purchases...</p>
        </div>
      </AppShell>
    )
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleFilterChange = (_filterKey: string, selected: string[]) => {
    setActiveFilters(selected)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!supplier.trim()) {
      toast.error('Supplier is required!')
      return
    }

    addPurchase({
      supplier: supplier.trim(),
      items: parseInt(items) || 0,
      total: parseFloat(total) || 0,
      status,
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate,
    })

    toast.success('Purchase order created successfully!')
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm(`Are you sure you want to delete purchase order ${id}?`)) {
      deletePurchase(id)
      toast.success('Purchase order deleted successfully!')
    }
  }

  const handleDownload = (purchase: Purchase) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(purchase, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute("href", dataStr)
    downloadAnchor.setAttribute("download", `purchase-${purchase.id}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    toast.success('Purchase order details downloaded!')
  }

  const filters = {
    status: [
      { id: 'delivered', label: 'Delivered', count: purchases.filter((p) => p.status === 'delivered').length },
      { id: 'shipped', label: 'Shipped', count: purchases.filter((p) => p.status === 'shipped').length },
      { id: 'processing', label: 'Processing', count: purchases.filter((p) => p.status === 'processing').length },
    ],
  }

  const columns = [
    { key: 'id', label: 'PO Number', sortable: true },
    { key: 'supplier', label: 'Supplier', sortable: true },
    { key: 'items', label: 'Items', sortable: true, render: (value: number) => `${value} items` },
    {
      key: 'total',
      label: 'Total',
      sortable: true,
      render: (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => <StatusBadge status={value as any} />,
    },
    { key: 'deliveryDate', label: 'Expected Delivery', sortable: true },
  ]

  const actions = (row: any) => (
    <div className="flex items-center gap-2">
      <button 
        onClick={() => handleDownload(row)}
        className="p-2 hover:bg-muted rounded-lg transition-colors"
        title="Download"
      >
        <Download className="w-4 h-4" />
      </button>
      <button 
        onClick={() => handleDelete(row.id)}
        className="p-2 hover:bg-muted rounded-lg transition-colors text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
        title="Delete"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  )

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Purchases</h1>
            <p className="text-foreground/60 mt-2">Manage purchase orders and supplier transactions</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-all"
          >
            <Plus className="w-5 h-5" />
            New Purchase Order
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Orders</p>
            <p className="text-3xl font-bold text-foreground">{purchases.length}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Spent</p>
            <p className="text-3xl font-bold text-foreground">
              ${purchases.reduce((sum, p) => sum + p.total, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Items Ordered</p>
            <p className="text-3xl font-bold text-foreground">{purchases.reduce((sum, p) => sum + p.items, 0)}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Delivered</p>
            <p className="text-3xl font-bold text-green-600">{purchases.filter((p) => p.status === 'delivered').length}</p>
          </div>
        </div>

        {/* Filters */}
        <FilterBar onSearch={handleSearch} filters={filters} onFilterChange={handleFilterChange} searchPlaceholder="Search purchase orders..." />

        {/* Data Table */}
        <DataTable columns={columns} data={filteredPurchases} actions={actions} />
      </div>

      {/* New Purchase Order Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h3 className="text-xl font-bold text-foreground">New Purchase Order</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Supplier Name *</label>
                  <input
                    type="text"
                    required
                    value={supplier}
                    onChange={(e) => setSupplier(e.target.value)}
                    placeholder="e.g. Global Electronics Ltd"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    list="supplier-suggestions"
                  />
                  <datalist id="supplier-suggestions">
                    {suppliers.map(s => <option key={s.id} value={s.name} />)}
                  </datalist>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Items Count *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={items}
                      onChange={(e) => setItems(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Total Cost ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="0"
                      value={total}
                      onChange={(e) => setTotal(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Expected Delivery Date *</label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Order Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  >
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border mt-6">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-2 px-4 bg-muted hover:bg-muted/80 rounded-lg font-medium text-sm transition-colors text-foreground"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 px-4 bg-secondary text-secondary-foreground rounded-lg font-medium text-sm hover:bg-secondary/90 shadow-sm transition-colors"
                  >
                    Create PO
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  )
}
