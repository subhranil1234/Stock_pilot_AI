'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useStoreContext } from '@/lib/store'

const staticCommands = [
  { id: 'nav-1', label: 'Dashboard', path: '/', category: 'Navigation' },
  { id: 'nav-2', label: 'Products', path: '/products', category: 'Navigation' },
  { id: 'nav-3', label: 'Sales', path: '/sales', category: 'Navigation' },
  { id: 'nav-4', label: 'Invoices', path: '/invoices', category: 'Navigation' },
  { id: 'nav-5', label: 'Customers', path: '/customers', category: 'Navigation' },
  { id: 'nav-6', label: 'Suppliers', path: '/suppliers', category: 'Navigation' },
  { id: 'nav-7', label: 'Analytics', path: '/analytics', category: 'Navigation' },
  { id: 'nav-8', label: 'AI Insights', path: '/ai-insights', category: 'Navigation' },
  { id: 'nav-9', label: 'Settings', path: '/settings', category: 'Navigation' },
  { id: 'act-1', label: 'Create Invoice', path: '/create-invoice', category: 'Actions' },
]

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [search, setSearch] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  
  // Bring in store context to search real data (#17)
  const { products, customers, suppliers, invoices } = useStoreContext()

  const allCommands = useMemo(() => {
    const dynamicCommands: typeof staticCommands = []
    
    // Only inject dynamic data if they start typing to avoid cluttering the default view
    if (search.length > 1) {
      products.forEach(p => {
        dynamicCommands.push({ id: `prod-${p.id}`, label: p.name, path: '/products', category: 'Products' })
      })
      customers.forEach(c => {
        dynamicCommands.push({ id: `cust-${c.id}`, label: c.name, path: '/customers', category: 'Customers' })
      })
      suppliers.forEach(s => {
        dynamicCommands.push({ id: `sup-${s.id}`, label: s.name, path: '/suppliers', category: 'Suppliers' })
      })
      invoices.forEach(i => {
        dynamicCommands.push({ id: `inv-${i.id}`, label: `${i.invoiceNumber} - ${i.clientName}`, path: '/invoices', category: 'Invoices' })
      })
    }
    return [...staticCommands, ...dynamicCommands]
  }, [search, products, customers, suppliers, invoices])

  const filteredCommands = useMemo(() => {
    return allCommands.filter((cmd) =>
      cmd.label.toLowerCase().includes(search.toLowerCase()) || cmd.category.toLowerCase().includes(search.toLowerCase())
    ).slice(0, 50) // Limit to 50 results for performance
  }, [allCommands, search])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (filteredCommands.length > 0 ? (prev + 1) % filteredCommands.length : 0))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (filteredCommands.length > 0 ? (prev - 1 + filteredCommands.length) % filteredCommands.length : 0))
      }
      if (e.key === 'Enter' && filteredCommands.length > 0) {
        e.preventDefault()
        handleSelect(filteredCommands[selectedIndex])
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, selectedIndex, search, filteredCommands])

  const handleSelect = (cmd: (typeof staticCommands)[0]) => {
    if (cmd.path) {
      window.location.href = cmd.path
    }
    onClose()
    setSearch('')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-xl z-50"
          >
            <div className="bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  autoFocus
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setSelectedIndex(0)
                  }}
                  placeholder="Search commands, customers, products..."
                  className="flex-1 bg-transparent text-foreground outline-none"
                />
                <button onClick={onClose} className="p-1 hover:bg-muted rounded">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Commands List */}
              <div className="max-h-96 overflow-y-auto">
                {filteredCommands.length > 0 ? (
                  <div className="py-2">
                    {filteredCommands.map((cmd, index) => (
                      <motion.button
                        key={cmd.id}
                        onClick={() => handleSelect(cmd)}
                        onMouseEnter={() => setSelectedIndex(index)}
                        whileHover={{ x: 4 }}
                        className={`w-full px-4 py-3 text-left transition-colors ${
                          index === selectedIndex ? 'bg-muted' : 'hover:bg-muted/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-foreground">{cmd.label}</p>
                            <p className="text-xs text-muted-foreground">{cmd.category}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{cmd.path}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                ) : (
                  <div className="px-4 py-8 text-center text-muted-foreground">No results found</div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-muted/50 text-xs text-muted-foreground">
                <span>Press ESC to close</span>
                <span>↑↓ to navigate • ↵ to select</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
