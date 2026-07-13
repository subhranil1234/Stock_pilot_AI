'use client'

import { AppShell } from '@/components/app-shell'
import { useState } from 'react'
import { ChevronRight, CheckCircle2, Store, Users, Package, CreditCard, BarChart3, Zap } from 'lucide-react'

interface Step {
  id: number
  title: string
  description: string
  icon: React.ReactNode
  completed: boolean
}

export default function HandoverPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const steps: Step[] = [
    {
      id: 1,
      title: 'Business Setup',
      description: 'Configure your business profile and basic settings',
      icon: <Store className="w-8 h-8" />,
      completed: completedSteps.includes(1),
    },
    {
      id: 2,
      title: 'Add Products',
      description: 'Import or create your product catalog',
      icon: <Package className="w-8 h-8" />,
      completed: completedSteps.includes(2),
    },
    {
      id: 3,
      title: 'Manage Suppliers',
      description: 'Add and organize your supplier contacts',
      icon: <Users className="w-8 h-8" />,
      completed: completedSteps.includes(3),
    },
    {
      id: 4,
      title: 'Payment Settings',
      description: 'Configure payment methods and billing',
      icon: <CreditCard className="w-8 h-8" />,
      completed: completedSteps.includes(4),
    },
    {
      id: 5,
      title: 'Reports & Analytics',
      description: 'Set up your dashboard and reports',
      icon: <BarChart3 className="w-8 h-8" />,
      completed: completedSteps.includes(5),
    },
    {
      id: 6,
      title: 'Integrations',
      description: 'Connect third-party tools and services',
      icon: <Zap className="w-8 h-8" />,
      completed: completedSteps.includes(6),
    },
  ]

  const handleStepComplete = () => {
    if (!completedSteps.includes(steps[currentStep].id)) {
      setCompletedSteps([...completedSteps, steps[currentStep].id])
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleSkip = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const currentStepData = steps[currentStep]
  const progress = (completedSteps.length / steps.length) * 100

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome to StockPilot AI</h1>
          <p className="text-foreground/60 mt-2">Let&apos;s set up your business operating system in 6 easy steps</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Steps */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <p className="text-sm font-semibold text-foreground/60 mb-4">SETUP PROGRESS</p>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{completedSteps.length} of 6 complete</span>
                  <span className="text-sm font-bold text-secondary">{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-secondary to-secondary/80 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {steps.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => setCurrentStep(idx)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      idx === currentStep
                        ? 'bg-secondary/10 border border-secondary text-secondary'
                        : step.completed
                          ? 'bg-green-50 border border-green-200 text-green-700'
                          : 'bg-muted/50 border border-border text-foreground/70 hover:bg-muted'
                    }`}
                  >
                    {step.completed ? (
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">
                        {step.id}
                      </div>
                    )}
                    <div className="text-left">
                      <p className="text-sm font-medium">{step.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-8">
              {/* Step Icon and Title */}
              <div className="mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/10 flex items-center justify-center mb-6 text-secondary">
                  {currentStepData.icon}
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-2">{currentStepData.title}</h2>
                <p className="text-foreground/60">{currentStepData.description}</p>
              </div>

              {/* Content based on step */}
              <div className="mb-8 space-y-6">
                {currentStep === 0 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Business Name</label>
                      <input
                        type="text"
                        defaultValue="StockPilot AI"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Industry</label>
                      <select className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary">
                        <option>Retail & E-commerce</option>
                        <option>Wholesale</option>
                        <option>Manufacturing</option>
                        <option>Services</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Business Size</label>
                      <select className="w-full px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-secondary">
                        <option>1-10 employees</option>
                        <option>11-50 employees</option>
                        <option>51-200 employees</option>
                        <option>200+ employees</option>
                      </select>
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-4">
                    <p className="text-foreground/70">You can add products in two ways:</p>
                    <div className="space-y-3">
                      <button className="w-full p-4 border-2 border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-all text-left">
                        <p className="font-semibold text-foreground">Import from CSV</p>
                        <p className="text-sm text-foreground/60">Upload a spreadsheet with your product data</p>
                      </button>
                      <button className="w-full p-4 border-2 border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-all text-left">
                        <p className="font-semibold text-foreground">Add Manually</p>
                        <p className="text-sm text-foreground/60">Create products one by one in the system</p>
                      </button>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <p className="text-foreground/70">Connect with your supplier network:</p>
                    <div className="bg-muted/50 border border-border rounded-lg p-4">
                      <p className="font-medium text-foreground mb-2">Quick Actions:</p>
                      <ul className="text-sm text-foreground/70 space-y-1">
                        <li>• Add supplier contact information</li>
                        <li>• Set default payment terms</li>
                        <li>• Configure communication preferences</li>
                        <li>• Track supplier performance</li>
                      </ul>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <p className="text-foreground/70">Set up your payment and billing configuration:</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                        <input type="radio" name="payment" id="stripe" defaultChecked />
                        <label htmlFor="stripe" className="flex-1 cursor-pointer">
                          <p className="font-medium text-foreground">Stripe</p>
                          <p className="text-sm text-foreground/60">Process payments online</p>
                        </label>
                      </div>
                      <div className="flex items-center gap-3 p-4 border border-border rounded-lg">
                        <input type="radio" name="payment" id="bank" />
                        <label htmlFor="bank" className="flex-1 cursor-pointer">
                          <p className="font-medium text-foreground">Bank Transfer</p>
                          <p className="text-sm text-foreground/60">Manual payment processing</p>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-4">
                    <p className="text-foreground/70">Customize your dashboard metrics:</p>
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="font-medium text-foreground">Revenue & Sales Trends</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="font-medium text-foreground">Inventory Levels</span>
                      </label>
                      <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="font-medium text-foreground">Customer Insights</span>
                      </label>
                    </div>
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="space-y-4">
                    <p className="text-foreground/70">Connect tools to enhance your workflow:</p>
                    <div className="space-y-3">
                      <button className="w-full p-4 border border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-all text-left flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">Email Integration</p>
                          <p className="text-sm text-foreground/60">Send invoice reminders automatically</p>
                        </div>
                        <span className="text-secondary">✓</span>
                      </button>
                      <button className="w-full p-4 border border-border rounded-lg hover:border-secondary hover:bg-secondary/5 transition-all text-left flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">Slack Notifications</p>
                          <p className="text-sm text-foreground/60">Get alerts on important events</p>
                        </div>
                        <span className="opacity-50">○</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-8 border-t border-border">
                <button
                  onClick={handleSkip}
                  className="px-6 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
                >
                  Skip
                </button>
                <button
                  onClick={handleStepComplete}
                  className="flex-1 px-6 py-2 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2"
                >
                  {currentStep === steps.length - 1 ? 'Finish Setup' : 'Continue'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
