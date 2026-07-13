'use client'

import { useState } from 'react'
import { Building2 } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export function BusinessSettings() {
  const { businessName, businessAddress, businessTaxId, businessRegistration, businessType, updateBusiness } =
    useSettingsStore()
  const [name, setName] = useState(businessName)
  const [address, setAddress] = useState(businessAddress)
  const [taxId, setTaxId] = useState(businessTaxId)
  const [registration, setRegistration] = useState(businessRegistration)
  const [type, setType] = useState(businessType)

  const handleSave = () => {
    updateBusiness({
      businessName: name,
      businessAddress: address,
      businessTaxId: taxId,
      businessRegistration: registration,
      businessType: type,
    })
    toast.success('Business settings saved successfully!')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Building2 size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Business Information</h2>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Business Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Business Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Tax ID / VAT Number</label>
            <input
              type="text"
              value={taxId}
              onChange={(e) => setTaxId(e.target.value)}
              className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Registration Number</label>
            <input
              type="text"
              value={registration}
              onChange={(e) => setRegistration(e.target.value)}
              className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Business Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option>Retail</option>
            <option>Wholesale</option>
            <option>Services</option>
            <option>Manufacturing</option>
            <option>Other</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Business Info
        </button>
      </div>
    </motion.div>
  )
}
