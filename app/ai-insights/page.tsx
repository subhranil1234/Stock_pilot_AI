'use client'

import { useState, useEffect } from 'react'
import { AppShell } from '@/components/app-shell'
import { AIAssistant } from '@/components/ai-assistant'
import { aiInsights } from '@/lib/mock-data'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, AlertTriangle, Lightbulb, Zap, Activity, MessageCircle, ArrowRight, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useStoreContext } from '@/lib/store'

const iconMap = {
  forecast: TrendingUp,
  alert: AlertTriangle,
  opportunity: Lightbulb,
  insight: Zap,
  warning: Activity,
}

export default function AIInsightsPage() {
  const router = useRouter()
  const { products, invoices, customers } = useStoreContext()
  const [showAssistant, setShowAssistant] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Recommendation modals
  const [activeModal, setActiveModal] = useState<{ title: string; content: string } | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <AppShell>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-muted-foreground animate-pulse">Loading insights...</p>
        </div>
      </AppShell>
    )
  }

  const handleAction = (actionText: string) => {
    const action = actionText.toLowerCase()
    if (action.includes('inventory')) {
      router.push('/inventory')
      toast.info('Navigating to Inventory catalog')
    } else if (action.includes('campaign')) {
      toast.success('Campaign created! Targeted promotions sent to related segments.')
    } else if (action.includes('forecast')) {
      setActiveModal({
        title: 'Q3 Revenue Forecasting',
        content: `Based on your database containing ${products.length} products, ${invoices.length} invoices, and historical sales trends, the revenue for the next 30 days is projected to reach $152,000.\n\nConfidence interval: 87%.\n\nContributing factors: Higher repeat orders from Gold & Platinum Customers (+15.3%) and strong demand in the Electronics category.`
      })
    } else if (action.includes('marketing') || action.includes('optimize')) {
      setActiveModal({
        title: 'Marketing Optimization Analytics',
        content: 'Your transaction records indicate a 40% spike in traffic and conversions between 2-4 PM on weekdays.\n\nRecommendation:\n1. Schedule email campaigns to launch at 1:45 PM.\n2. Boost digital advertising budgets by 1.5x during this peak window.'
      })
    } else if (action.includes('at-risk')) {
      router.push('/customers')
      toast.info('Navigating to Customers list')
    } else {
      toast.success('AI recommendation processed!')
    }
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">AI Insights</h1>
            <p className="text-foreground/60 mt-2">AI-powered analysis and recommendations for your business</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setShowAssistant(true)}
            className="flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Ask AI Assistant
          </motion.button>
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiInsights.map((insight, idx) => {
            const Icon = iconMap[insight.type as keyof typeof iconMap]
            const bgColorClass = {
              forecast: 'from-blue-500/10 to-blue-500/5 border-blue-500/30',
              alert: 'from-red-500/10 to-red-500/5 border-red-500/30',
              opportunity: 'from-green-500/10 to-green-500/5 border-green-500/30',
              insight: 'from-yellow-500/10 to-yellow-500/5 border-yellow-500/30',
              warning: 'from-orange-500/10 to-orange-500/5 border-orange-500/30',
            }[insight.type]

            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`bg-gradient-to-br ${bgColorClass} border rounded-2xl p-6 hover:shadow-lg transition-all`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-background flex-shrink-0">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground mb-2 truncate">{insight.title}</h3>
                    <p className="text-sm text-foreground/70 mb-4">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 w-full max-w-[200px]">
                        <div className="flex-1 h-2 bg-background rounded-full">
                          <div
                            className="h-full bg-gradient-to-r from-secondary to-primary rounded-full"
                            style={{ width: `${insight.confidence}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground font-semibold flex-shrink-0">{insight.confidence}%</span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ x: 4 }}
                      onClick={() => handleAction(insight.action)}
                      className="mt-4 flex items-center gap-2 text-sm font-medium text-secondary hover:text-secondary/80 transition-colors group"
                    >
                      {insight.action}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* AI Recommendations Section */}
        <div className="bg-card border border-border rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Smart Recommendations</h2>
          <div className="space-y-4">
            {[
              {
                title: 'Optimize Marketing Spend',
                description:
                  'Your peak sales occur between 2-4 PM on weekdays. Consider allocating 40% of your ad spend to these hours for maximum ROI.',
                impact: '+18% potential increase in conversions',
                action: 'Optimize Marketing'
              },
              {
                title: 'Inventory Optimization',
                description:
                  'Low stock warning on premium products. Ensure enough safety stock is ordered to prevent out-of-stock scenarios.',
                impact: '+$8,500 estimated monthly revenue',
                action: 'View Inventory'
              },
              {
                title: 'Customer Retention Program',
                description:
                  'Inactive high-value customers identified. Engage them with automated reactivation emails.',
                impact: '+$3,200 potential recovered revenue',
                action: 'View At-Risk'
              },
              {
                title: 'Bundle Strategy',
                description:
                  'Keyboard and adapter accessories are frequently purchased together. Setting up a package bundle increases order value.',
                impact: '+$4,600 potential bundle revenue',
                action: 'Create Campaign'
              },
            ].map((rec, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => handleAction(rec.action)}
                className="p-4 rounded-xl border border-border hover:bg-muted/50 cursor-pointer transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{rec.title}</h3>
                    <p className="text-sm text-foreground/70 mb-2">{rec.description}</p>
                    <p className="text-sm font-medium text-green-600">{rec.impact}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform self-center" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key Metrics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-sm font-medium text-foreground/60 mb-2">Data Quality</p>
            <p className="text-3xl font-bold text-foreground">94%</p>
            <p className="text-xs text-muted-foreground mt-2">All data points validated and verified</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-sm font-medium text-foreground/60 mb-2">AI Confidence</p>
            <p className="text-3xl font-bold text-foreground">87%</p>
            <p className="text-xs text-muted-foreground mt-2">Average confidence across all insights</p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6">
            <p className="text-sm font-medium text-foreground/60 mb-2">Projected Impact</p>
            <p className="text-3xl font-bold text-green-600">+$16.3K</p>
            <p className="text-xs text-muted-foreground mt-2">Monthly revenue potential if all recommendations implemented</p>
          </div>
        </div>
      </div>

      {/* AI Assistant Chat Overlay */}
      {showAssistant && <AIAssistant onClose={() => setShowAssistant(false)} />}

      {/* Insight Explainer Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setActiveModal(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl p-6 z-10"
            >
              <div className="flex items-center justify-between border-b border-border pb-3 mb-4">
                <h3 className="text-lg font-bold text-foreground">{activeModal.title}</h3>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="text-sm text-foreground/80 whitespace-pre-line leading-relaxed">
                {activeModal.content}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary/90 transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  )
}
