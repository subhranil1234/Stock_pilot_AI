'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, X, Minimize2 } from 'lucide-react'
import { useStoreContext } from '@/lib/store'

interface AIAssistantProps {
  onClose?: () => void
}

export function AIAssistant({ onClose }: AIAssistantProps) {
  const { products, invoices, customers, suppliers, purchases } = useStoreContext()
  const [messages, setMessages] = useState<Array<{ id: number; type: 'user' | 'ai'; text: string }>>([
    { id: 1, type: 'ai', text: 'Hello! I\'m your StockPilot AI Assistant. How can I help you today? I can analyze your data, provide real-time inventory counts, calculate revenue metrics, or list low stock items.' },
  ])
  const [input, setInput] = useState('')
  const [isMinimized, setIsMinimized] = useState(false)
  const messagesEnd = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!input.trim()) return

    const text = input.trim()
    const userMessage = { id: messages.length + 1, type: 'user' as const, text }
    setMessages([...messages, userMessage])
    setInput('')

    // Simulate intelligent parsing based on store state
    setTimeout(() => {
      let reply = ''
      const lower = text.toLowerCase()

      if (lower.includes('low stock') || lower.includes('out of stock') || lower.includes('stock warning')) {
        const lowStock = products.filter(p => p.stock < 20)
        if (lowStock.length > 0) {
          reply = `Here are the items running low in stock (< 20 units):\n\n` + 
            lowStock.map(p => `* **${p.name}** (${p.stock} units left, SKU: ${p.sku})`).join('\n')
        } else {
          reply = `Good news! All of your ${products.length} products have a healthy stock level (> 20 units).`
        }
      } else if (lower.includes('inventory') || lower.includes('stock') || lower.includes('product')) {
        const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
        reply = `Your store catalog contains **${products.length} products** with a total of **${totalStock} units** in stock across all categories.`
      } else if (lower.includes('revenue') || lower.includes('sales') || lower.includes('financial')) {
        const totalRev = invoices.reduce((sum, inv) => sum + inv.amount, 0)
        const pendingRev = invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0)
        reply = `According to your invoice records:\n\n* **Total Invoice Revenue**: $${totalRev.toLocaleString(undefined, { minimumFractionDigits: 2 })}\n* **Awaiting Payment (Pending)**: $${pendingRev.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
      } else if (lower.includes('invoice')) {
        const paidCount = invoices.filter(i => i.status === 'paid').length
        const pendingCount = invoices.filter(i => i.status === 'pending').length
        reply = `You have a total of **${invoices.length} invoices** in the system:\n\n* **Paid**: ${paidCount}\n* **Pending**: ${pendingCount}\n* **Drafts**: ${invoices.length - paidCount - pendingCount}`
      } else if (lower.includes('customer')) {
        reply = `You are managing **${customers.length} registered customers** in your database. Key high-value tiers: ${customers.filter(c => c.lifetime === 'Premium' || c.lifetime === 'Gold').map(c => c.name).join(', ')}.`
      } else if (lower.includes('supplier')) {
        reply = `You have **${suppliers.length} active suppliers** registered (e.g. Global Electronics, Premium Materials).`
      } else if (lower.includes('purchase')) {
        const totalPurch = purchases.reduce((sum, p) => sum + p.total, 0)
        reply = `You have issued **${purchases.length} purchase orders** totaling **$${totalPurch.toLocaleString()}** in expenditure.`
      } else if (lower.includes('help') || lower.includes('capabilities') || lower.includes('what can you do')) {
        reply = `I can help you audit and analyze your business operations! Ask me about:\n\n* **Stock & Inventory**: "Which items are low stock?" or "What is our total inventory?"\n* **Sales & Revenue**: "What is our total revenue?" or "Summarize our invoices"\n* **Relationships**: "How many customers do we have?" or "List our suppliers"\n* **Transactions**: "Show purchase orders"`
      } else {
        reply = `I've analyzed your database containing ${products.length} products, ${invoices.length} invoices, and ${customers.length} customers. How can I assist you with these business metrics?`
      }

      const aiMessage = { id: messages.length + 2, type: 'ai' as const, text: reply }
      setMessages((prev) => [...prev, aiMessage])
    }, 600)
  }

  if (isMinimized) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-secondary/80 shadow-lg flex items-center justify-center cursor-pointer z-40"
        onClick={() => setIsMinimized(false)}
      >
        <div className="text-white font-bold text-xl">AI</div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      className="fixed bottom-6 right-6 w-96 h-[450px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col z-40 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div>
          <h3 className="font-semibold text-foreground text-sm">StockPilot AI Assistant</h3>
          <span className="text-[10px] text-green-500 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Connected to Live Database
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsMinimized(true)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title="Minimize"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-muted rounded-lg transition-colors text-red-500"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                  msg.type === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-muted text-foreground rounded-bl-none border border-border/50'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEnd} />
      </div>

      {/* Input */}
      <div className="border-t border-border p-4 bg-muted/10">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about stock, revenue, or invoice logs..."
            className="flex-1 bg-input border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-secondary text-foreground placeholder-muted-foreground"
          />
          <button
            onClick={handleSendMessage}
            disabled={!input.trim()}
            className="p-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 disabled:opacity-50 transition-all shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
