'use client'

import { AppShell } from '@/components/app-shell'
import { useState, useEffect } from 'react'
import { Search, Plus, Edit2, Trash2, Filter, Download, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStoreContext, Product } from '@/lib/store'
import { toast } from 'sonner'

export default function ProductsPage() {
  const { products, categories: storeCategories, addProduct, updateProduct, deleteProduct } = useStoreContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  
  // Mounted flag to avoid hydration mismatch
  const [mounted, setMounted] = useState(false)

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  // Form states
  const [name, setName] = useState('')
  const [sku, setSku] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('0')
  const [stock, setStock] = useState('0')
  const [status, setStatus] = useState<'Active' | 'Inactive'>('Active')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading products catalog...</p>
        </div>
      </AppShell>
    )
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Merge store categories and existing product categories to ensure empty categories are visible
  const categories = Array.from(new Set([...products.map((p) => p.category), ...storeCategories.map((c) => c.name)]))

  const openAddModal = () => {
    setEditingProduct(null)
    setName('')
    setSku('')
    setCategory('')
    setPrice('0')
    setStock('0')
    setStatus('Active')
    setIsModalOpen(true)
  }

  const openEditModal = (product: Product) => {
    setEditingProduct(product)
    setName(product.name)
    setSku(product.sku)
    setCategory(product.category)
    setPrice(String(product.price))
    setStock(String(product.stock))
    setStatus(product.status)
    setIsModalOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !sku.trim() || !category.trim()) {
      toast.error('Please fill in Name, SKU, and Category.')
      return
    }

    const priceNum = parseFloat(price) || 0
    const stockNum = parseInt(stock) || 0

    if (editingProduct) {
      // Check duplicate SKU on edit (#30)
      const isDuplicateSKU = products.some(p => p.id !== editingProduct.id && p.sku.toLowerCase() === sku.trim().toLowerCase())
      if (isDuplicateSKU) {
        toast.error('A product with this SKU already exists.')
        return
      }

      updateProduct({
        id: editingProduct.id,
        name: name.trim(),
        sku: sku.trim(),
        category: category.trim(),
        price: priceNum,
        stock: stockNum,
        status,
      })
      toast.success('Product updated successfully!')
    } else {
      // Check duplicate SKU on add (#30)
      const isDuplicateSKU = products.some(p => p.sku.toLowerCase() === sku.trim().toLowerCase())
      if (isDuplicateSKU) {
        toast.error('A product with this SKU already exists.')
        return
      }

      addProduct({
        name: name.trim(),
        sku: sku.trim(),
        category: category.trim(),
        price: priceNum,
        stock: stockNum,
        status,
      })
      toast.success('Product added successfully!')
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id)
      toast.success('Product deleted successfully!')
    }
  }

  const handleDownload = (product: Product) => {
    const dataStr = JSON.stringify(product, null, 2)
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute('href', url)
    downloadAnchor.setAttribute('download', `product-${product.sku}.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    document.body.removeChild(downloadAnchor)
    
    // Revoke the object URL to avoid memory leaks (#43)
    URL.revokeObjectURL(url)
    
    toast.success('Product details downloaded!')
  }

  const handleDownloadAll = () => {
    const escapeCSV = (val: string | number) => {
      // Better CSV escaping: double quotes and wrap in quotes if contains comma or newline or quotes (#41)
      const s = String(val)
      if (s.includes('"') || s.includes(',') || s.includes('\n')) {
        return `"${s.replace(/"/g, '""')}"`
      }
      return s
    }
    
    const csvContent = ["ID,Name,SKU,Category,Price,Stock,Status"]
      .concat(products.map(p =>
        [p.id, p.name, p.sku, p.category, p.price, p.stock, p.status].map(escapeCSV).join(',')
      ))
      .join("\n")
      
    // Use Blob and object URL for large exports instead of encodeURI which fails on large strings (#41, #43)
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', 'products_export.csv')
    document.body.appendChild(link)
    
    try { 
      link.click() 
    } finally { 
      link.remove() 
      URL.revokeObjectURL(url) // Cleanup
    }
    
    toast.success('Products exported to CSV!')
  }

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Products</h1>
            <p className="text-foreground/60 mt-2">Manage your product catalog</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openAddModal}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 shadow-sm hover:shadow-md transition-all"
          >
            <Plus size={20} />
            Add Product
          </motion.button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative flex items-center">
            <Search className="absolute left-3 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search by name or SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2 bg-muted border border-border rounded-lg text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {/* Clear search button (#36) */}
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3 text-muted-foreground hover:text-foreground"
                title="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <button 
            onClick={handleDownloadAll}
            className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <Download size={18} />
            <span className="text-sm font-medium">Export CSV</span>
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              selectedCategory === null
                ? 'bg-primary text-primary-foreground font-medium'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground font-medium'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50 border-b border-border sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">SKU</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-foreground/60 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProducts.map((product, index) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: Math.min(index * 0.03, 0.3) }}
                    className="border-b border-border hover:bg-muted/40 transition-colors duration-150 last:border-0"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{product.name}</td>
                    <td className="px-6 py-4 text-sm text-foreground/70">{product.sku}</td>
                    <td className="px-6 py-4 text-sm text-foreground/70">{product.category}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-foreground">${product.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`${product.stock > 20 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'} font-medium`}>
                        {product.stock} units
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        product.status === 'Active'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => openEditModal(product)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          title="Edit Product"
                        >
                          <Edit2 size={16} className="text-primary" />
                        </button>
                        <button 
                          onClick={() => handleDownload(product)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground/70 hover:text-foreground"
                          title="Download Details"
                        >
                          <Download size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-sm text-foreground/50">
                      No products found. Add a new product or adjust filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Info */}
        <div className="flex items-center justify-between text-sm text-foreground/60">
          <p>Showing {filteredProducts.length} of {products.length} products</p>
        </div>
      </div>

      {/* Add/Edit Modal */}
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
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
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
                  <label className="block text-sm font-medium text-foreground mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Premium Wireless Headphones"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">SKU *</label>
                    <input
                      type="text"
                      required
                      value={sku}
                      onChange={(e) => setSku(e.target.value)}
                      placeholder="e.g. PH-001"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Category *</label>
                    <input
                      type="text"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="e.g. Electronics"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                      list="category-suggestions"
                    />
                    <datalist id="category-suggestions">
                      {categories.map(c => <option key={c} value={c} />)}
                    </datalist>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Price ($) *</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      min="0"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Stock (Units) *</label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      placeholder="0"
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
                        name="status"
                        checked={status === 'Active'}
                        onChange={() => setStatus('Active')}
                        className="w-4 h-4 text-secondary focus:ring-secondary"
                      />
                      Active
                    </label>
                    <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={status === 'Inactive'}
                        onChange={() => setStatus('Inactive')}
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
                    {editingProduct ? 'Save Changes' : 'Create Product'}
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
