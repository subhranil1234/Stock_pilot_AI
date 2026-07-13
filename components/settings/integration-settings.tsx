'use client'

import { useState } from 'react'
import { Zap, Copy, X } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'

export function IntegrationSettings() {
  const { apiKey, webhookUrl, integratedServices, updateIntegrations } = useSettingsStore()
  const [key, setKey] = useState(apiKey)
  const [webhook, setWebhook] = useState(webhookUrl)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(key)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSave = () => {
    updateIntegrations({ apiKey: key, webhookUrl: webhook })
  }

  const availableServices = ['Stripe', 'Shopify', 'Square', 'PayPal', 'AWS', 'Google Cloud']

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Zap size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Integrations</h2>
      </div>
      <div className="space-y-6">
        {/* API Key */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">API Key</label>
          <div className="flex gap-2">
            <input
              type="password"
              value={key}
              readOnly
              className="flex-1 px-4 py-2 bg-muted border border-border rounded-lg text-foreground font-mono text-sm"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors flex items-center gap-2"
            >
              <Copy size={16} />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Webhook Configuration */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Webhook URL</label>
          <input
            type="url"
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
            placeholder="https://example.com/webhooks"
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Connected Services */}
        <div>
          <h3 className="font-medium text-foreground mb-3">Connected Services</h3>
          <div className="space-y-2 mb-4">
            {integratedServices.map((service) => (
              <div key={service} className="p-3 bg-muted/30 rounded-lg border border-border flex items-center justify-between">
                <span className="font-medium text-foreground">{service}</span>
                <button className="p-1 hover:bg-red-600/20 rounded transition-colors">
                  <X size={16} className="text-red-600" />
                </button>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Add New Integration</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {availableServices.map((service) => (
                <button
                  key={service}
                  disabled={integratedServices.includes(service)}
                  className={`p-3 rounded-lg border-2 transition-all font-medium text-sm ${
                    integratedServices.includes(service)
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border hover:border-border/80 text-foreground'
                  }`}
                >
                  {integratedServices.includes(service) ? '✓ ' : '+ '}
                  {service}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Integration Settings
        </button>
      </div>
    </motion.div>
  )
}
