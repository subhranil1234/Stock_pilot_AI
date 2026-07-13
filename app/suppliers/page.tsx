'use client'

import { AppShell } from '@/components/app-shell'
import { DataTable } from '@/components/data-table'
import { FilterBar } from '@/components/filter-bar'
import { StatusBadge } from '@/components/status-badge'
import { useStoreContext, Supplier } from '@/lib/store'
import { Plus, Star, Edit, Trash2, Download, X } from 'lucide-react'
import { useState, useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

export default function SuppliersPage() {
  const { suppliers, addSupplier, updateSupplier, deleteSupplier } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null)

  // Form states
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [products, setProducts] = useState('0')
  const [rating, setRating] = useState('5.0')
  const [status, setStatus] = useState('active')
  const [category, setCategory] = useState('')

  useEffect(() => {
    setMounted(true)
  }, [])

  // Composable filters using useMemo (#13)
  const filteredSuppliers = useMemo(() => {
    let result = suppliers
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (supp) =>
          supp.name.toLowerCase().includes(q) ||
          supp.email.toLowerCase().includes(q) ||
          supp.contact.toLowerCase().includes(q) ||
          supp.category.toLowerCase().includes(q)
      )
    }
    if (activeFilters.length > 0) {
      result = result.filter((supp) => activeFilters.includes(supp.status) || activeFilters.includes(supp.category))
    }
    return result
  }, [suppliers, searchQuery, activeFilters])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading suppliers...</p>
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
    setEditingSupplier(null)
    setName('')
    setContact('')
    setEmail('')
    setPhone('')
    setProducts('0')
    setRating('5.0')
    setStatus('active')
    setCategory('')
    setIsModalOpen(true)
  }

  const openEditModal = (supplier: Supplier) => {
    setEditingSupplier(supplier)
    setName(supplier.name)
    setContact(supplier.contact)
    setEmail(supplier.email)
    setPhone(supplier.phone)
    setProducts(String(supplier.products))
    setRating(String(supplier.rating))
    setStatus(supplier.status)
    setCategory(supplier.category)
    setIsModalOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !contact.trim() || !email.trim()) {
      toast.error('Name, Contact Person, and Email are required.')
      return
    }

    const prodCount = parseInt(products) || 0
    let rateNum = parseFloat(rating) || 5.0

    // Rating clamp validation (#24)
    rateNum = Math.min(5.0, Math.max(1.0, rateNum))

    if (editingSupplier) {
      // Check duplicate email on edit (only if changing to an existing one)
      const isDuplicateEmail = suppliers.some(s => s.id !== editingSupplier.id && s.email.toLowerCase() === email.trim().toLowerCase())
      if (isDuplicateEmail) {
        toast.error('A supplier with this email already exists.')
        return
      }

      updateSupplier({
        id: editingSupplier.id,
        name: name.trim(),
        contact: contact.trim(),
        email: email.trim(),
        phone: phone.trim(),
        products: prodCount,
        rating: rateNum,
        status,
        category: category.trim() || 'General',
      })
      toast.success('Supplier updated successfully!')
    } else {
      // Duplicate email check before add (#32)
      const isDuplicateEmail = suppliers.some(s => s.email.toLowerCase() === email.trim().toLowerCase())
      if (isDuplicateEmail) {
        toast.error('A supplier with this email already exists.')
        return
      }

      addSupplier({
        name: name.trim(),
        contact: contact.trim(),
        email: email.trim(),
        phone: phone.trim(),
        products: prodCount,
        rating: rateNum,
        status,
        category: category.trim() || 'General',
      })
      toast.success('Supplier added successfully!')
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id: number, sName: string) => {
    if (confirm(`Are you sure you want to delete supplier "${sName}"?`)) {
      deleteSupplier(id)
      toast.success('Supplier deleted successfully!')
    }
  }

  const handleDownload = (supplier: Supplier) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(supplier, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute("href", dataStr)
    downloadAnchor.setAttribute("download", `supplier-${supplier.name.replace(/\s+/g, '_')}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    toast.success('Supplier details downloaded!')
  }

  const filters = {
    status: [
      { id: 'active', label: 'Active', count: suppliers.filter((s) => s.status === 'active').length },
      { id: 'inactive', label: 'Inactive', count: suppliers.filter((s) => s.status === 'inactive').length },
    ],
    category: Array.from(new Set(suppliers.map(s => s.category))).map(cat => ({
      id: cat,
      label: cat,
      count: suppliers.filter(s => s.category === cat).length
    }))
  }

  const columns = [
    { key: 'name', label: 'Supplier Name', sortable: true },
    { key: 'contact', label: 'Contact Person', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    {
      key: 'rating',
      label: 'Rating',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold">{value.toFixed(1)}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => <StatusBadge status={value as any} />,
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
            <h1 className="text-3xl font-bold text-foreground">Suppliers</h1>
            <p className="text-foreground/60 mt-2">Manage your supplier relationships and contacts</p>
          </div>
          <button 
            onClick={openAddModal}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Supplier
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Suppliers</p>
            <p className="text-3xl font-bold text-foreground">{suppliers.length}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Active Suppliers</p>
            <p className="text-3xl font-bold text-green-600">{suppliers.filter((s) => s.status === 'active').length}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Avg Rating</p>
            <p className="text-3xl font-bold text-foreground">
              {suppliers.length ? (suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1) : '5.0'}
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-foreground/60 mb-2">Total Products</p>
            <p className="text-3xl font-bold text-foreground">{suppliers.reduce((sum, s) => sum + s.products, 0)}</p>
          </div>
        </div>

        {/* Filters */}
        <FilterBar onSearch={handleSearch} filters={filters} onFilterChange={handleFilterChange} searchPlaceholder="Search suppliers..." />

        {/* Data Table */}
        <DataTable columns={columns} data={filteredSuppliers} actions={actions} />
      </div>

      {/* Add/Edit Supplier Modal */}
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
                  {editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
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
                  <label className="block text-sm font-medium text-foreground mb-1">Supplier Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nexus Electronics Corp"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Contact Person *</label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="e.g. Robert Downey"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Category</label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="e.g. Electronics, Packaging"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="supplier@email.com"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Products Count</label>
                    <input
                      type="number"
                      min="0"
                      value={products}
                      onChange={(e) => setProducts(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Rating (1.0 to 5.0)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="1.0"
                      max="5.0"
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Status</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                      <input
                        type="radio"
                        name="supplier-status"
                        checked={status === 'active'}
                        onChange={() => setStatus('active')}
                        className="w-4 h-4 text-secondary focus:ring-secondary"
                      />
                      Active
                    </label>
                    <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                      <input
                        type="radio"
                        name="supplier-status"
                        checked={status === 'inactive'}
                        onChange={() => setStatus('inactive')}
                        className="w-4 h-4 text-secondary focus:ring-secondary"
                      />
                      Inactive
                    </label>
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
                    {editingSupplier ? 'Save Changes' : 'Add Supplier'}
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
