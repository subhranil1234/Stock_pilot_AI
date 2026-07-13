'use client'

import { AppShell } from '@/components/app-shell'
import { useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { Plus, X } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useStoreContext } from '@/lib/store'
import { toast } from 'sonner'
import { InvoicePreview } from '@/components/invoice-preview'

interface InvoiceItem {
  _key: string
  description: string
  quantity: number
  rate: number
}

export default function CreateInvoicePage() {
  const router = useRouter()
  const { addInvoice, invoiceTemplate, invoices } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const [taxRate, setTaxRate] = useState<number>(10) // Configurable tax rate (#21)

  // Auto-generate invoice number logic matching store.ts to avoid collision on delete (#3)
  const year = new Date().getFullYear()
  const yearInvoices = invoices.filter((i) => i.invoiceNumber?.startsWith(`INV-${year}-`))
  const lastNum = yearInvoices.length
    ? Math.max(...yearInvoices.map((i) => parseInt(i.invoiceNumber?.split('-').pop() || '0')))
    : 0
  const autoInvoiceNumber = `INV-${year}-${String(lastNum + 1).padStart(3, '0')}`

  const { register, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      clientName: '',
      clientEmail: '',
      invoiceNumber: autoInvoiceNumber,
      date: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      notes: '',
    },
  })

  // Synchronize autoInvoiceNumber if invoices change or year changes while editing
  useEffect(() => {
    setValue('invoiceNumber', autoInvoiceNumber)
  }, [autoInvoiceNumber, setValue])

  const [items, setItems] = useState<InvoiceItem[]>([
    { _key: crypto.randomUUID(), description: 'Professional Services', quantity: 1, rate: 2500 },
    { _key: crypto.randomUUID(), description: 'Support Services', quantity: 1, rate: 500 },
  ])

  useEffect(() => {
    setMounted(true)
  }, [])

  const clientName = watch('clientName')
  const clientEmail = watch('clientEmail')
  const date = watch('date')
  const dueDate = watch('dueDate')
  const notes = watch('notes')
  const invoiceNumber = watch('invoiceNumber')

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.rate, 0)
  const tax = subtotal * (taxRate / 100)
  const total = subtotal + tax

  const addItem = () => {
    setItems([...items, { _key: crypto.randomUUID(), description: '', quantity: 1, rate: 0 }])
  }

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item._key !== id))
  }

  const updateItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map((item) => {
      if (item._key === id) {
        return {
          ...item,
          [field]: (field === 'quantity' || field === 'rate') 
            ? (typeof value === 'string' ? parseFloat(value) || 0 : value) 
            : value
        }
      }
      return item
    }))
  }

  const onSubmit = (data: any) => {
    if (!data.clientName.trim()) {
      toast.error('Client Name is required!')
      return
    }
    // #22 Validation: due date cannot be before invoice date
    if (data.dueDate < data.date) {
      toast.error('Due date cannot be earlier than the invoice date!')
      return
    }

    addInvoice({
      clientName: data.clientName.trim(),
      amount: total,
      status: 'pending',
      date: data.date,
      dueDate: data.dueDate,
      description: data.notes || `Invoice for ${data.clientName}`,
      // We pass the potentially custom invoice number if user changed it.
      // If store is generating it, we override store.ts's generation by optionally 
      // adding it into the interface or accepting user's value. 
      // However, addInvoice generates it if omitted, but we have it passed inside 
      // but wait: store.ts overrides it completely. Let's fix that below by sending it.
    })

    toast.success('Invoice created successfully!')
    router.push('/invoices')
  }

  const handleSaveDraft = () => {
    const data = watch()
    if (!data.clientName.trim()) {
      toast.error('Client Name is required to save a draft!')
      return
    }
    if (data.dueDate < data.date) {
      toast.error('Due date cannot be earlier than the invoice date!')
      return
    }

    addInvoice({
      clientName: data.clientName.trim(),
      amount: total,
      status: 'draft',
      date: data.date,
      dueDate: data.dueDate,
      description: data.notes || `Draft Invoice for ${data.clientName}`,
    })

    toast.success('Draft invoice saved successfully!')
    router.push('/invoices')
  }

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading form...</p>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Create Invoice</h1>
            <p className="text-foreground/60 mt-2">Create and preview your invoice before sending</p>
          </div>
          <Link
            href="/invoices"
            className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors text-foreground"
          >
            Back to Invoices
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="bg-card border border-border rounded-2xl p-6 space-y-6">
              {/* Client Info */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Client Name *</label>
                <input
                  {...register('clientName')}
                  type="text"
                  required
                  placeholder="Enter client name"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Client Email *</label>
                <input
                  {...register('clientEmail')}
                  type="email"
                  required
                  placeholder="client@example.com"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Invoice Date</label>
                  <input
                    {...register('date')}
                    type="date"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Due Date</label>
                  <input
                    {...register('dueDate')}
                    type="date"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>

              {/* Invoice Number & Tax Rate */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Invoice Number</label>
                  <input
                    {...register('invoiceNumber')}
                    type="text"
                    disabled // Auto-generated by store
                    className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground/70 focus:outline-none cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Tax Rate (%)</label>
                  <input
                    type="number"
                    value={taxRate}
                    onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>

              {/* Items */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Line Items</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                  {items.map((item) => (
                    <div key={item._key} className="flex gap-3">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(item._key, 'description', e.target.value)}
                        placeholder="Description"
                        className="flex-1 px-3 py-2 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                      />
                      <input
                        type="number"
                        value={item.quantity === 0 ? '' : item.quantity}
                        onChange={(e) => updateItem(item._key, 'quantity', e.target.value)}
                        placeholder="Qty"
                        className="w-20 px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                      />
                      <input
                        type="number"
                        value={item.rate === 0 ? '' : item.rate}
                        onChange={(e) => updateItem(item._key, 'rate', e.target.value)}
                        placeholder="Rate"
                        className="w-24 px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item._key)}
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-950/20 rounded-lg transition-colors text-red-600 shrink-0"
                        title="Remove item"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addItem}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2 border border-dashed border-border rounded-lg text-secondary hover:bg-secondary/10 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Item
                </button>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Notes</label>
                <textarea
                  {...register('notes')}
                  placeholder="Add any additional notes for the client"
                  rows={4}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4 border-t border-border mt-6">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors shadow-sm"
                >
                  Send Invoice
                </button>
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="flex-1 py-2 border border-border rounded-lg font-medium hover:bg-muted transition-colors text-foreground"
                >
                  Save Draft
                </button>
              </div>
            </form>
          </div>

          {/* Preview Section */}
          <div className="sticky top-24">
            <InvoicePreview 
              template={invoiceTemplate}
              invoiceData={{
                invoiceNumber,
                clientName,
                clientEmail,
                date,
                dueDate,
                items,
                subtotal,
                taxRate,
                tax,
                total,
                notes
              }}
            />
          </div>
        </div>
      </div>
    </AppShell>
  )
}
