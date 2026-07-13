'use client'

import { AppShell } from '@/components/app-shell'
import { DataTable } from '@/components/data-table'
import { FilterBar } from '@/components/filter-bar'
import { StatusBadge } from '@/components/status-badge'
import { useStoreContext, Customer } from '@/lib/store'
import { Plus, Mail, Phone, Edit, Trash2, Download, X } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

export default function CustomersPage() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)

  // Form states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [totalSpent, setTotalSpent] = useState('0')
  const [orders, setOrders] = useState('0')
  const [status, setStatus] = useState('active')
  const [lifetime, setLifetime] = useState('Standard')

  useEffect(() => {
    setMounted(true)
  }, [])

  // Composable filters using useMemo (#13)
  const filteredCustomers = useMemo(() => {
    let result = customers
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (cust) =>
          cust.name.toLowerCase().includes(q) ||
          cust.email.toLowerCase().includes(q) ||
          cust.phone.includes(searchQuery)
      )
    }
    if (activeFilters.length > 0) {
      result = result.filter((cust) => activeFilters.includes(cust.status) || activeFilters.includes(cust.lifetime))
    }
    return result
  }, [customers, searchQuery, activeFilters])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading customers...</p>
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

  const openAddModal = () => {
    setEditingCustomer(null)
    setName('')
    setEmail('')
    setPhone('')
    setTotalSpent('0')
    setOrders('0')
    setStatus('active')
    setLifetime('Standard')
    setIsModalOpen(true)
  }

  const openEditModal = (customer: Customer) => {
    setEditingCustomer(customer)
    setName(customer.name)
    setEmail(customer.email)
    setPhone(customer.phone)
    setTotalSpent(String(customer.totalSpent))
    setOrders(String(customer.orders))
    setStatus(customer.status)
    setLifetime(customer.lifetime)
    setIsModalOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) {
      toast.error('Name and Email are required.')
      return
    }

    const spentNum = parseFloat(totalSpent) || 0
    const ordCount = parseInt(orders) || 0

    if (editingCustomer) {
      // Check duplicate email on edit
      const isDuplicate = customers.some(c => c.id !== editingCustomer.id && c.email.toLowerCase() === email.trim().toLowerCase())
      if (isDuplicate) {
        toast.error('A customer with this email already exists.')
        return
      }

      updateCustomer({
        id: editingCustomer.id,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        totalSpent: spentNum,
        orders: ordCount,
        joinDate: editingCustomer.joinDate,
        status,
        lifetime,
      })
      toast.success('Customer updated successfully!')
    } else {
      // Check duplicate email on add (#31)
      const isDuplicate = customers.some(c => c.email.toLowerCase() === email.trim().toLowerCase())
      if (isDuplicate) {
        toast.error('A customer with this email already exists.')
        return
      }

      addCustomer({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        totalSpent: spentNum,
        orders: ordCount,
        joinDate: new Date().toISOString().split('T')[0],
        status,
        lifetime,
      })
      toast.success('Customer added successfully!')
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id: number, cName: string) => {
    if (confirm(`Are you sure you want to delete customer "${cName}"?`)) {
      deleteCustomer(id)
      toast.success('Customer deleted successfully!')
    }
  }

  const handleDownload = (customer: Customer) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(customer, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute("href", dataStr)
    downloadAnchor.setAttribute("download", `customer-${customer.name.replace(/\s+/g, '_')}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    toast.success('Customer details downloaded!')
  }

  const filters = {
    status: [
      { id: 'active', label: 'Active', count: customers.filter((c) => c.status === 'active').length },
      { id: 'inactive', label: 'Inactive', count: customers.filter((c) => c.status === 'inactive').length },
    ],
    lifetime: [
      { id: 'Premium', label: 'Premium', count: customers.filter((c) => c.lifetime === 'Premium').length },
      { id: 'Gold', label: 'Gold', count: customers.filter((c) => c.lifetime === 'Gold').length },
      { id: 'Silver', label: 'Silver', count: customers.filter((c) => c.lifetime === 'Silver').length },
      { id: 'Standard', label: 'Standard', count: customers.filter((c) => c.lifetime === 'Standard').length },
    ],
  }

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    {
      key: 'email',
      label: 'Email',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-muted-foreground" />
          {value}
        </div>
      ),
    },
    {
      key: 'totalSpent',
      label: 'Total Spent',
      sortable: true,
      render: (value: number) => `$${value.toLocaleString()}`,
    },
    {
      key: 'orders',
      label: 'Orders',
      sortable: true,
      render: (value: number) => `${value} orders`,
    },
    {
      key: 'lifetime',
      label: 'Status Tier',
      render: (value: string) => <StatusBadge status={value === 'Premium' || value === 'Gold' || value === 'Platinum' ? 'active' : 'inactive'} label={value} />,
    },
  ]

  const actions = (row: any) => (
    <div className="flex items-center gap-2">
      <button 
        onClick={() => openEditModal(row)}
        className="p-2 hover:bg-muted rounded-lg transition-colors"
        title="Edit"
      >
        <Edit className="w-4 h-4" />
      </button>
      <button 
        onClick={() => handleDownload(row)}
        className="p-2 hover:bg-muted rounded-lg transition-colors"
        title="Download"
      >
        <Download className="w-4 h-4" />
      </button>
      <button 
        onClick={() => handleDelete(row.id, row.name)}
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
            <h1 className="text-3xl font-bold text-foreground">Customers</h1>
            <p className="text-foreground/60 mt-2">Manage your customer base and relationships</p>
          </div>
          <button 
            onClick={openAddModal}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Customer
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Customers</p>
            <p className="text-3xl font-bold text-foreground">{customers.length}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-foreground">
              ${customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Avg Order Value</p>
            <p className="text-3xl font-bold text-foreground">
              $
              {customers.reduce((sum, c) => sum + c.orders, 0) > 0 ? (
                (customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.reduce((sum, c) => sum + c.orders, 0)).toLocaleString('en-US', {
                  maximumFractionDigits: 0,
                })
              ) : '0'}
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Active Customers</p>
            <p className="text-3xl font-bold text-green-600">{customers.filter((c) => c.status === 'active').length}</p>
          </div>
        </div>

        {/* Filters */}
        <FilterBar onSearch={handleSearch} filters={filters} onFilterChange={handleFilterChange} searchPlaceholder="Search customers..." />

        {/* Data Table */}
        <DataTable columns={columns} data={filteredCustomers} actions={actions} />
      </div>

      {/* Add/Edit Customer Modal */}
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
              className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h3 className="text-xl font-bold text-foreground">
                  {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Clark Kent"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="customer@email.com"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Total Spent ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={totalSpent}
                      onChange={(e) => setTotalSpent(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Orders Count</label>
                    <input
                      type="number"
                      min="0"
                      value={orders}
                      onChange={(e) => setOrders(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Lifetime Tier</label>
                    <select
                      value={lifetime}
                      onChange={(e) => setLifetime(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    >
                      <option value="Standard">Standard</option>
                      <option value="Bronze">Bronze</option>
                      <option value="Silver">Silver</option>
                      <option value="Gold">Gold</option>
                      <option value="Platinum">Platinum</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </div>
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
                    {editingCustomer ? 'Save Changes' : 'Add Customer'}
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
