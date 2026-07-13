'use client'

import { AppShell } from '@/components/app-shell'
import { DataTable } from '@/components/data-table'
import { FilterBar } from '@/components/filter-bar'
import { StatusBadge } from '@/components/status-badge'
import { useStoreContext } from '@/lib/store'
import { Plus, Download, Eye, Trash2, X } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { InvoicePreview } from '@/components/invoice-preview'
import { motion, AnimatePresence } from 'framer-motion'

export default function InvoicesPage() {
  const { invoices, invoiceTemplate, deleteInvoice } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [viewingInvoice, setViewingInvoice] = useState<any | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Composable filters using useMemo (#12)
  const filteredInvoices = useMemo(() => {
    let result = invoices
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (inv) =>
          inv.invoiceNumber.toLowerCase().includes(q) ||
          inv.clientName.toLowerCase().includes(q) ||
          inv.description.toLowerCase().includes(q)
      )
    }
    if (activeFilters.length > 0) {
      result = result.filter((inv) => activeFilters.includes(inv.status))
    }
    return result
  }, [invoices, searchQuery, activeFilters])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading invoices...</p>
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

  const handleDelete = (id: string) => {
    if (confirm(`Are you sure you want to delete invoice ${id}?`)) {
      deleteInvoice(id)
      toast.success('Invoice deleted successfully!')
    }
  }

  const handleDownload = (invoice: any) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(invoice, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute("href", dataStr)
    downloadAnchor.setAttribute("download", `invoice-${invoice.id}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    toast.success('Invoice details downloaded!')
  }

  const filters = {
    status: [
      { id: 'paid', label: 'Paid', count: invoices.filter((i) => i.status === 'paid').length },
      { id: 'pending', label: 'Pending', count: invoices.filter((i) => i.status === 'pending').length },
      { id: 'draft', label: 'Draft', count: invoices.filter((i) => i.status === 'draft').length },
    ],
  }

  const columns = [
    { 
      key: 'invoiceNumber', 
      label: 'Invoice ID', 
      sortable: true,
      render: (value: string, row: any) => value || row.id 
    },
    { key: 'clientName', label: 'Client', sortable: true },
    {
      key: 'amount',
      label: 'Amount',
      sortable: true,
      render: (value: number) => `$${value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => <StatusBadge status={value as any} />,
    },
    { key: 'dueDate', label: 'Due Date', sortable: true },
  ]

  const actions = (row: any) => (
    <div className="flex items-center gap-2">
      <button 
        onClick={() => setViewingInvoice(row)}
        className="p-2 hover:bg-muted rounded-lg transition-colors" 
        title="View Invoice"
      >
        <Eye className="w-4 h-4" />
      </button>
      <button 
        onClick={() => handleDownload(row)}
        className="p-2 hover:bg-muted rounded-lg transition-colors" 
        title="Download Data"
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
            <h1 className="text-3xl font-bold text-foreground">Invoices</h1>
            <p className="text-foreground/60 mt-2">Manage your invoices and track payments</p>
          </div>
          <Link
            href="/create-invoice"
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-all"
          >
            <Plus className="w-5 h-5" />
            Create Invoice
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Invoices</p>
            <p className="text-3xl font-bold text-foreground">{invoices.length}</p>
            <p className="text-xs text-foreground/50 mt-2">All time</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Amount</p>
            <p className="text-3xl font-bold text-foreground">
              ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-foreground/50 mt-2">All invoices</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Pending Amount</p>
            <p className="text-3xl font-bold text-yellow-600">
              $
              {invoices
                .filter((inv) => inv.status === 'pending')
                .reduce((sum, inv) => sum + inv.amount, 0)
                .toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-foreground/50 mt-2">Awaiting payment</p>
          </div>
        </div>

        {/* Filters */}
        <FilterBar onSearch={handleSearch} filters={filters} onFilterChange={handleFilterChange} searchPlaceholder="Search invoices..." />

        {/* Data Table */}
        <DataTable columns={columns} data={filteredInvoices} actions={actions} />
      </div>

      {/* View Invoice Modal */}
      <AnimatePresence>
        {viewingInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setViewingInvoice(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-gray-100 rounded-2xl shadow-2xl overflow-y-auto z-10 p-4 sm:p-8"
            >
              <div className="flex items-center justify-between mb-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200 sticky top-0 z-20">
                <div className="flex items-center gap-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    Invoice {viewingInvoice.invoiceNumber || viewingInvoice.id}
                  </h3>
                  <StatusBadge status={viewingInvoice.status} />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownload(viewingInvoice)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                  >
                    <Download size={16} />
                    Download JSON
                  </button>
                  <button
                    onClick={() => {
                      // Note: Next phase we could add a PDF print capability here
                      window.print()
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    Print
                  </button>
                  <button
                    onClick={() => setViewingInvoice(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Centered preview container */}
              <div className="max-w-3xl mx-auto print:m-0 print:max-w-none shadow-sm">
                <InvoicePreview
                  template={invoiceTemplate}
                  invoiceData={{
                    invoiceNumber: viewingInvoice.invoiceNumber || viewingInvoice.id,
                    clientName: viewingInvoice.clientName,
                    date: viewingInvoice.date,
                    dueDate: viewingInvoice.dueDate,
                    items: [
                      { description: viewingInvoice.description, quantity: 1, rate: viewingInvoice.amount }
                    ],
                    subtotal: viewingInvoice.amount,
                    taxRate: 0,
                    tax: 0,
                    total: viewingInvoice.amount,
                    notes: ''
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  )
}
