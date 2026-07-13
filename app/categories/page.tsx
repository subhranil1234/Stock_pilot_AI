'use client'

import { AppShell } from '@/components/app-shell'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Package, TrendingUp, TrendingDown, X, Eye } from 'lucide-react'
import { useStoreContext, Category } from '@/lib/store'
import { useState, useEffect } from 'react'
import { toast } from 'sonner'

export default function CategoriesPage() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStoreContext()
  const [mounted, setMounted] = useState(false)

  // Modals state
  const [isNewCategoryOpen, setIsNewCategoryOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [viewProductsCategory, setViewProductsCategory] = useState<string | null>(null)

  // Form state
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [growthInput, setGrowthInput] = useState('0')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading categories...</p>
        </div>
      </AppShell>
    )
  }

  // ── Category stats computed from real products (#5, #26) ─────────────────
  // Revenue = sum of (price × stock) — estimated inventory value, always positive
  const getCategoryStats = (categoryName: string) => {
    const catProducts = products.filter(
      (p) => p.category.toLowerCase() === categoryName.toLowerCase()
    )
    const productCount = catProducts.length
    const revenue = catProducts.reduce((sum, p) => sum + p.price * p.stock, 0)
    return { productCount, revenue }
  }

  const resetForm = () => {
    setName('')
    setDescription('')
    setGrowthInput('0')
    setEditingCategory(null)
  }

  const openAddModal = () => {
    resetForm()
    setIsNewCategoryOpen(true)
  }

  const openEditModal = (category: Category) => { // #8 Edit functionality
    setEditingCategory(category)
    setName(category.name)
    setDescription(category.description)
    setGrowthInput(String(category.growth))
    setIsNewCategoryOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !description.trim()) {
      toast.error('Please enter a name and description.')
      return
    }

    if (editingCategory) {
      updateCategory({
        ...editingCategory,
        name: name.trim(),
        description: description.trim(),
        growth: parseFloat(growthInput) || 0,
      })
      toast.success('Category updated successfully!')
    } else {
      addCategory({
        name: name.trim(),
        description: description.trim(),
      })
      toast.success('Category added successfully!')
    }
    resetForm()
    setIsNewCategoryOpen(false)
  }

  const handleDelete = (id: string, catName: string) => {
    if (confirm(`Are you sure you want to delete "${catName}"? Products in this category will be uncategorised.`)) {
      deleteCategory(id)
      toast.success('Category deleted. Affected products have been uncategorised.')
    }
  }

  // Products belonging to the selected view category
  const viewCategoryProducts = viewProductsCategory
    ? products.filter(
        (p) => p.category.toLowerCase() === viewProductsCategory.toLowerCase()
      )
    : []

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Categories</h1>
            <p className="text-foreground/60 mt-2">Organize and manage your product categories</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={openAddModal}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
          >
            <Plus size={20} />
            New Category
          </motion.button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => {
            const stats = getCategoryStats(category.name)
            const isPositiveGrowth = category.growth >= 0
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
                className="group bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 relative"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <Package className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                      <p className="text-sm text-foreground/60">{category.description}</p>
                    </div>
                  </div>
                  {/* Action buttons — visible on hover (#8 Edit) */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => openEditModal(category)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors text-primary hover:bg-primary/10"
                      title="Edit Category"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id, category.name)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                      title="Delete Category"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs font-medium text-foreground/60 uppercase">Products</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{stats.productCount}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground/60 uppercase">Est. Value</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      ${stats.revenue > 1000 ? `${(stats.revenue / 1000).toFixed(1)}k` : stats.revenue.toFixed(0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground/60 uppercase">Growth</p>
                    {/* #37 conditional TrendingUp/Down icon based on growth sign */}
                    <div className="flex items-center gap-1 mt-1">
                      {isPositiveGrowth ? (
                        <TrendingUp size={18} className="text-green-600" />
                      ) : (
                        <TrendingDown size={18} className="text-red-500" />
                      )}
                      <p className={`text-2xl font-bold ${isPositiveGrowth ? 'text-green-600' : 'text-red-500'}`}>
                        {isPositiveGrowth ? '+' : ''}{category.growth}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* View Details Link */}
                <button
                  onClick={() => setViewProductsCategory(category.name)}
                  className="w-full mt-4 py-2 px-4 bg-muted hover:bg-muted/80 rounded-lg text-sm font-medium text-foreground transition-colors flex items-center justify-center gap-2"
                >
                  <Eye size={16} />
                  View Products
                </button>
              </motion.div>
            )
          })}
          {categories.length === 0 && (
            <div className="col-span-2 text-center py-12 text-sm text-foreground/50 border border-dashed border-border rounded-2xl">
              No categories found. Click &ldquo;New Category&rdquo; to get started.
            </div>
          )}
        </div>

        {/* Category Performance Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
        >
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Category Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-foreground/70 uppercase">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-foreground/70 uppercase">Products</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-foreground/70 uppercase">Est. Inventory Value</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-foreground/70 uppercase">Growth</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-foreground/70 uppercase">Avg Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {categories.map((category, index) => {
                  const stats = getCategoryStats(category.name)
                  const catProds = products.filter(
                    (p) => p.category.toLowerCase() === category.name.toLowerCase()
                  )
                  const avgPrice =
                    catProds.length > 0
                      ? catProds.reduce((sum, p) => sum + p.price, 0) / catProds.length
                      : 0
                  const isPos = category.growth >= 0
                  return (
                    <motion.tr
                      key={category.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: Math.min(index * 0.03, 0.2) }}
                      className="hover:bg-muted/40 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{category.name}</td>
                      <td className="px-6 py-4 text-sm text-foreground/70">{stats.productCount} items</td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">
                        ${stats.revenue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`font-semibold ${isPos ? 'text-green-600' : 'text-red-500'}`}>
                          {isPos ? '+' : ''}{category.growth}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground/70">${avgPrice.toFixed(2)}</td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Add / Edit Category Modal (#8) */}
      <AnimatePresence>
        {isNewCategoryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => { resetForm(); setIsNewCategoryOpen(false) }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h3 className="text-xl font-bold text-foreground">
                  {editingCategory ? 'Edit Category' : 'New Category'}
                </h3>
                <button
                  onClick={() => { resetForm(); setIsNewCategoryOpen(false) }}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Category Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Smart Devices"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Description *</label>
                  <textarea
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. Wearable electronics, sensors, and smart home appliances"
                    className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm resize-none"
                  />
                </div>

                {editingCategory && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Growth % (e.g. 12.5 or -3.2)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={growthInput}
                      onChange={(e) => setGrowthInput(e.target.value)}
                      className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                    />
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-border mt-6">
                  <button
                    type="button"
                    onClick={() => { resetForm(); setIsNewCategoryOpen(false) }}
                    className="flex-1 py-2 px-4 bg-muted hover:bg-muted/80 rounded-lg font-medium text-sm transition-colors text-foreground"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 px-4 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:opacity-90 shadow-sm transition-colors"
                  >
                    {editingCategory ? 'Save Changes' : 'Create Category'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* View Products Modal */}
      <AnimatePresence>
        {viewProductsCategory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setViewProductsCategory(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
                <h3 className="text-xl font-bold text-foreground">
                  Products in &ldquo;{viewProductsCategory}&rdquo;
                </h3>
                <button
                  onClick={() => setViewProductsCategory(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-4">
                <div className="overflow-x-auto border border-border rounded-xl">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground/75 font-semibold border-b border-border">
                      <tr>
                        <th className="px-4 py-3 text-left">Product Name</th>
                        <th className="px-4 py-3 text-left">SKU</th>
                        <th className="px-4 py-3 text-right">Price</th>
                        <th className="px-4 py-3 text-right">Stock</th>
                        <th className="px-4 py-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {viewCategoryProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-muted/40 transition-colors">
                          <td className="px-4 py-3 font-medium text-foreground">{p.name}</td>
                          <td className="px-4 py-3 text-foreground/70">{p.sku}</td>
                          <td className="px-4 py-3 text-right font-semibold text-foreground">${p.price.toFixed(2)}</td>
                          <td className="px-4 py-3 text-right">
                            <span className={`${p.stock > 20 ? 'text-green-600' : p.stock > 0 ? 'text-yellow-600' : 'text-red-600'} font-medium`}>
                              {p.stock} units
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              p.status === 'Active'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                            }`}>
                              {p.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {viewCategoryProducts.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-4 py-8 text-center text-foreground/50">
                            No products currently in this category.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-border flex justify-end flex-shrink-0">
                <button
                  onClick={() => setViewProductsCategory(null)}
                  className="px-6 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm font-medium transition-colors text-foreground"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  )
}
