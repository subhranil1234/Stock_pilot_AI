'use client'

import { AppShell } from '@/components/app-shell'
import { useState, useEffect, useRef } from 'react'
import { Layout, Type, Palette, Image as ImageIcon, Save, Download, Upload, X, Type as TypeIcon } from 'lucide-react'
import { useStoreContext } from '@/lib/store'
import { toast } from 'sonner'
import { InvoicePreview } from '@/components/invoice-preview'

export default function InvoiceBuilderPage() {
  const { invoiceTemplate, updateInvoiceTemplate } = useStoreContext()
  const [mounted, setMounted] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Local template state initialized from store
  const [template, setTemplate] = useState(invoiceTemplate)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Sync state if store updates
  useEffect(() => {
    if (mounted) {
      setTemplate(invoiceTemplate)
    }
  }, [invoiceTemplate, mounted])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading designer...</p>
        </div>
      </AppShell>
    )
  }

  const colors = ['#20b2aa', '#1e3a5f', '#ff8c42', '#a78bfa', '#10b981', '#ef4444', '#f59e0b', '#06b6d4']
  const layouts = ['minimal', 'standard', 'modern'] as const

  const handleSave = () => {
    updateInvoiceTemplate(template)
    toast.success('Invoice template saved successfully and applied globally!')
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error('File is too large. Please select an image under 2MB.')
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setTemplate(prev => ({ ...prev, logoUrl: reader.result as string }))
        toast.success('Logo uploaded!')
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveLogo = () => {
    setTemplate(prev => ({ ...prev, logoUrl: undefined }))
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    toast.success('Logo removed!')
  }

  const handleExport = () => {
    window.print()
    toast.success('Sent to printer / PDF exporter!')
  }

  const updateLabel = (key: keyof typeof template.labels, value: string) => {
    setTemplate(prev => ({
      ...prev,
      labels: { ...prev.labels, [key]: value }
    }))
  }

  const mockInvoiceData = {
    invoiceNumber: 'INV-2024-001',
    clientName: 'Acme Corporation',
    clientEmail: 'billing@acmecorp.com',
    date: 'Jan 15, 2024',
    dueDate: 'Feb 15, 2024',
    items: [
      { description: 'Professional Services', quantity: 1, rate: 2500 },
      { description: 'Software License', quantity: 2, rate: 500 }
    ],
    subtotal: 3500.00,
    taxRate: 10,
    tax: 350.00,
    total: 3850.00,
    notes: 'Thank you for your business. Please reach out with any questions regarding this invoice.'
  }

  return (
    <AppShell>
      <div className="space-y-8 print:p-0">
        <div className="flex items-center justify-between print:hidden flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Invoice Designer</h1>
            <p className="text-foreground/60 mt-2">Create custom invoice templates with live preview</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-3 border border-border rounded-lg font-medium bg-card hover:bg-muted transition-colors text-foreground"
            >
              <Save className="w-5 h-5" />
              Save Template
            </button>
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors"
            >
              <Download className="w-5 h-5" />
              Export / Print
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Control Panel */}
          <div className="xl:col-span-5 space-y-6 print:hidden">
            
            {/* Color Scheme */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-5 h-5 text-secondary" />
                <h3 className="font-semibold text-foreground">Color Scheme</h3>
              </div>
              <div className="grid grid-cols-8 sm:grid-cols-4 gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setTemplate({ ...template, color })}
                    className={`w-10 h-10 rounded-lg border-2 transition-all ${
                      template.color === color ? 'border-foreground scale-105 shadow-sm' : 'border-border'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Labels & Text Customization (#6 - Total Freedom) */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <TypeIcon className="w-5 h-5 text-secondary" />
                <h3 className="font-semibold text-foreground">Labels & Text</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1">Invoice Title</label>
                  <input
                    type="text"
                    value={template.labels.title}
                    onChange={(e) => updateLabel('title', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1">Invoice ID Label</label>
                  <input
                    type="text"
                    value={template.labels.invoiceNumber}
                    onChange={(e) => updateLabel('invoiceNumber', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1">Bill To</label>
                  <input
                    type="text"
                    value={template.labels.billTo}
                    onChange={(e) => updateLabel('billTo', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1">Date</label>
                  <input
                    type="text"
                    value={template.labels.date}
                    onChange={(e) => updateLabel('date', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1">Due Date</label>
                  <input
                    type="text"
                    value={template.labels.dueDate}
                    onChange={(e) => updateLabel('dueDate', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground/70 mb-1">Notes</label>
                  <input
                    type="text"
                    value={template.labels.notes}
                    onChange={(e) => updateLabel('notes', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                  />
                </div>
              </div>

              <div className="border-t border-border mt-4 pt-4">
                <h4 className="text-xs font-semibold text-foreground/80 mb-3 uppercase tracking-wider">Table Headers & Totals</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-foreground/70 mb-1">Item Header</label>
                    <input
                      type="text"
                      value={template.labels.item}
                      onChange={(e) => updateLabel('item', e.target.value)}
                      className="w-full px-3 py-1.5 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground/70 mb-1">Qty Header</label>
                    <input
                      type="text"
                      value={template.labels.qty}
                      onChange={(e) => updateLabel('qty', e.target.value)}
                      className="w-full px-3 py-1.5 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground/70 mb-1">Rate Header</label>
                    <input
                      type="text"
                      value={template.labels.rate}
                      onChange={(e) => updateLabel('rate', e.target.value)}
                      className="w-full px-3 py-1.5 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground/70 mb-1">Amount</label>
                    <input
                      type="text"
                      value={template.labels.amount}
                      onChange={(e) => updateLabel('amount', e.target.value)}
                      className="w-full px-3 py-1.5 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground/70 mb-1">Subtotal</label>
                    <input
                      type="text"
                      value={template.labels.subtotal}
                      onChange={(e) => updateLabel('subtotal', e.target.value)}
                      className="w-full px-3 py-1.5 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground/70 mb-1">Total</label>
                    <input
                      type="text"
                      value={template.labels.total}
                      onChange={(e) => updateLabel('total', e.target.value)}
                      className="w-full px-3 py-1.5 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Layout */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Layout className="w-5 h-5 text-secondary" />
                <h3 className="font-semibold text-foreground">Layout Settings</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground/60 mb-2">
                    <span>Heading Font Size</span>
                    <span>{template.headingFontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="18"
                    max="48"
                    value={template.headingFontSize}
                    onChange={(e) => setTemplate({ ...template, headingFontSize: parseInt(e.target.value) })}
                    className="w-full accent-secondary"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-foreground/60 mb-2">
                    <span>Body Font Size</span>
                    <span>{template.bodyFontSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="18"
                    value={template.bodyFontSize}
                    onChange={(e) => setTemplate({ ...template, bodyFontSize: parseInt(e.target.value) })}
                    className="w-full accent-secondary"
                  />
                </div>
              </div>
            </div>

            {/* Elements & Brand */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="w-5 h-5 text-secondary" />
                <h3 className="font-semibold text-foreground">Elements & Logo</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground/75 mb-2">Brand Logo</label>
                  {template.logoUrl ? (
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
                      <img src={template.logoUrl} alt="Preview" className="w-10 h-10 object-contain rounded bg-white border border-border" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-foreground/80 font-medium truncate">logo_uploaded.png</p>
                      </div>
                      <button 
                        onClick={handleRemoveLogo}
                        className="p-1 hover:bg-red-100 rounded-lg text-red-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-3 px-4 border border-dashed border-border hover:bg-muted/50 rounded-lg text-xs font-medium text-foreground transition-colors flex items-center justify-center gap-2"
                    >
                      <Upload size={16} />
                      Upload Brand Logo
                    </button>
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleLogoUpload} 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>

                <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                  <input
                    type="checkbox"
                    checked={template.showLogo}
                    onChange={(e) => setTemplate({ ...template, showLogo: e.target.checked })}
                    className="w-4 h-4 rounded text-secondary focus:ring-secondary"
                  />
                  <span className="font-medium text-foreground text-sm">Show Logo in Header</span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                  <input
                    type="checkbox"
                    checked={template.showBankDetails}
                    onChange={(e) => setTemplate({ ...template, showBankDetails: e.target.checked })}
                    className="w-4 h-4 rounded text-secondary focus:ring-secondary"
                  />
                  <span className="font-medium text-foreground text-sm">Show Bank Details / Footer</span>
                </label>

                {template.showBankDetails && (
                  <div>
                    <label className="block text-xs font-semibold text-foreground/75 mb-2">Footer Text</label>
                    <textarea 
                      value={template.bankDetailsText}
                      onChange={(e) => setTemplate(prev => ({ ...prev, bankDetailsText: e.target.value }))}
                      rows={4}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary text-sm resize-none"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="xl:col-span-7">
            <div className="sticky top-24">
              <InvoicePreview template={template} invoiceData={mockInvoiceData} />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
