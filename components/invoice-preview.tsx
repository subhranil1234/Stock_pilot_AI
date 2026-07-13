import { InvoiceTemplate } from '@/lib/store'

interface InvoicePreviewProps {
  template: InvoiceTemplate
  invoiceData: {
    invoiceNumber: string
    clientName: string
    clientEmail?: string
    date: string
    dueDate: string
    items: Array<{ _key?: string, description: string, quantity: number, rate: number }>
    subtotal: number
    tax: number
    taxRate: number
    total: number
    notes?: string
  }
}

export function InvoicePreview({ template, invoiceData }: InvoicePreviewProps) {
  const { labels, companyDetails, bankDetailsText } = template

  return (
    <div 
      className="bg-white border border-gray-200 rounded-2xl p-8 shadow-xl text-gray-900 w-full"
      style={{ fontFamily: 'sans-serif' }}
    >
      {/* Dynamic Design Header */}
      <div 
        className="mb-8 pb-6 border-b-2"
        style={{ borderColor: template.color }}
      >
        <div className="flex items-start justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            {template.showLogo && (
              template.logoUrl ? (
                <img 
                  src={template.logoUrl} 
                  alt="Brand Logo" 
                  className="w-14 h-14 rounded-lg object-contain border border-gray-200" 
                />
              ) : (
                <div
                  className="w-14 h-14 rounded-lg flex items-center justify-center text-white font-bold text-xl"
                  style={{ backgroundColor: template.color }}
                >
                  {companyDetails.name.charAt(0) || 'SP'}
                </div>
              )
            )}
            <div>
              <h2 
                className="font-bold leading-tight uppercase tracking-wider" 
                style={{ 
                  color: template.color,
                  fontSize: `${template.headingFontSize}px` 
                }}
              >
                {labels.title}
              </h2>
              <p className="text-sm text-gray-600 font-medium">{companyDetails.name}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{labels.invoiceNumber}</p>
            <p className="text-xl font-bold" style={{ color: template.color }}>
              {invoiceData.invoiceNumber}
            </p>
          </div>
        </div>
      </div>

      {/* Client Details */}
      <div className="mb-8 space-y-5 text-sm">
        <div>
          <p className="font-semibold text-gray-500 uppercase tracking-wider text-xs mb-1">{labels.billTo}</p>
          <p className="text-base font-bold text-gray-900">{invoiceData.clientName || 'Client Name'}</p>
          {invoiceData.clientEmail && <p className="text-gray-600">{invoiceData.clientEmail}</p>}
        </div>
        <div className="grid grid-cols-2 gap-6 text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-100">
          <div>
            <p className="font-semibold text-gray-900 text-xs uppercase mb-1">{labels.date}</p>
            <p className="font-medium">{invoiceData.date}</p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-xs uppercase mb-1">{labels.dueDate}</p>
            <p className="font-medium">{invoiceData.dueDate}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      {template.layout !== 'minimal' && (
        <div className="mb-8 text-sm">
          <table className="w-full">
            <thead>
              <tr 
                className="border-b-2"
                style={{ borderBottomColor: template.color }}
              >
                <th className="text-left py-3 font-semibold text-gray-900">{labels.item}</th>
                <th className="text-center py-3 font-semibold text-gray-900 w-16">{labels.qty}</th>
                <th className="text-right py-3 font-semibold text-gray-900 w-24">{labels.rate}</th>
                <th className="text-right py-3 font-semibold text-gray-900 w-24">{labels.amount}</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items.map((item, idx) => (
                <tr key={item._key || idx} className="border-b border-gray-100 last:border-0">
                  <td className="py-3 text-gray-700">{item.description || 'Item'}</td>
                  <td className="py-3 text-center text-gray-700">{item.quantity}</td>
                  <td className="py-3 text-right text-gray-700">${item.rate.toFixed(2)}</td>
                  <td className="py-3 text-right font-semibold text-gray-900">${(item.quantity * item.rate).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Totals */}
      <div 
        className="space-y-3 mb-8 border-t-2 pt-6"
        style={{ fontSize: `${template.bodyFontSize}px`, borderTopColor: template.color }}
      >
        <div className="flex justify-end gap-6 items-center">
          <span className="text-gray-600 font-medium">{labels.subtotal}:</span>
          <span className="w-32 text-right text-gray-900 font-semibold">${invoiceData.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-end gap-6 items-center">
          <span className="text-gray-600 font-medium">{labels.tax} ({invoiceData.taxRate}%):</span>
          <span className="w-32 text-right text-gray-900 font-semibold">${invoiceData.tax.toFixed(2)}</span>
        </div>
        <div 
          className="flex justify-end gap-6 text-lg border-t border-gray-200 pt-4 mt-2"
        >
          <span className="font-bold text-gray-900 uppercase tracking-wide">{labels.total}:</span>
          <span className="w-32 text-right font-bold" style={{ color: template.color }}>${invoiceData.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Notes */}
      {invoiceData.notes && (
        <div className="border-t border-gray-100 pt-6 text-sm mb-8">
          <p className="font-semibold text-gray-500 uppercase tracking-wider text-xs mb-2">{labels.notes}</p>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl">{invoiceData.notes}</p>
        </div>
      )}

      {/* Footer / Bank Details */}
      {template.showBankDetails && (
        <div 
          className="border-t pt-6 mt-8 text-xs text-gray-500 grid grid-cols-1 md:grid-cols-2 gap-8"
          style={{ borderTopColor: template.color }}
        >
          <div>
            <p className="font-semibold text-gray-700 mb-2 uppercase tracking-wider">Bank Details & Info</p>
            <p className="whitespace-pre-wrap leading-relaxed">{bankDetailsText}</p>
          </div>
          <div className="md:text-right">
            <p className="font-semibold text-gray-700 mb-2 uppercase tracking-wider">Contact</p>
            <p>{companyDetails.email}</p>
            <p>{companyDetails.phone}</p>
            <p className="whitespace-pre-wrap mt-1">{companyDetails.address}</p>
          </div>
        </div>
      )}
    </div>
  )
}
