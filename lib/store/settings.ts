import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SettingsState {
  // Profile
  profileName: string
  profileEmail: string
  profilePhone: string
  profileAddress: string
  profileAvatar: string | null

  // Theme
  theme: 'light' | 'dark' | 'system'
  language: string
  colorScheme: 'default' | 'blue' | 'green' | 'purple'

  // Business Info
  businessName: string
  businessAddress: string
  businessTaxId: string
  businessRegistration: string
  businessType: string

  // Payments & Billing
  billingEmail: string
  billingAddress: string
  paymentMethod: string
  invoiceFrequency: 'monthly' | 'quarterly' | 'annual'
  invoiceFormat: 'pdf' | 'email' | 'both'

  // Security
  twoFactorEnabled: boolean
  loginHistory: Array<{ date: string; device: string; ip: string }>
  connectedDevices: Array<{ name: string; lastActive: string }>

  // Integrations
  apiKey: string
  webhookUrl: string
  integratedServices: string[]

  // Data & Privacy
  dataExportEnabled: boolean
  gdprCompliance: boolean
  privacyLevel: 'public' | 'private' | 'custom'
  cookiePreferences: {
    analytics: boolean
    marketing: boolean
    essential: boolean
  }

  // Email Preferences
  emailFrequency: 'instant' | 'daily' | 'weekly' | 'never'
  emailDigest: boolean
  notificationEmails: boolean
  marketingEmails: boolean

  // Regional Settings
  timezone: string
  taxRegion: string
  complianceRegion: string

  // Advanced Settings
  apiRateLimit: number
  webhookRetries: number
  dataRetentionDays: number

  // Notifications
  lowStockAlerts: boolean
  orderNotifications: boolean
  weeklyReports: boolean
  systemUpdates: boolean

  // Actions
  updateProfile: (data: Partial<SettingsState>) => void
  updateTheme: (data: Partial<SettingsState>) => void
  updateBusiness: (data: Partial<SettingsState>) => void
  updatePayments: (data: Partial<SettingsState>) => void
  updateSecurity: (data: Partial<SettingsState>) => void
  updateIntegrations: (data: Partial<SettingsState>) => void
  updatePrivacy: (data: Partial<SettingsState>) => void
  updateEmail: (data: Partial<SettingsState>) => void
  updateRegional: (data: Partial<SettingsState>) => void
  updateAdvanced: (data: Partial<SettingsState>) => void
  resetSettings: () => void
}

const initialState = {
  profileName: 'John Doe',
  profileEmail: 'john@example.com',
  profilePhone: '+1 (555) 123-4567',
  profileAddress: '123 Main St, City, State 12345',
  profileAvatar: null,
  theme: 'system' as const,
  language: 'en',
  colorScheme: 'default' as const,
  businessName: 'My Store',
  businessAddress: '456 Business Ave, City, State 67890',
  businessTaxId: 'XX-1234567',
  businessRegistration: 'REG-123456',
  businessType: 'Retail',
  billingEmail: 'billing@example.com',
  billingAddress: '789 Billing St, City, State 11111',
  paymentMethod: 'Credit Card',
  invoiceFrequency: 'monthly' as const,
  invoiceFormat: 'both' as const,
  twoFactorEnabled: false,
  loginHistory: [
    { date: '2024-07-11 10:30 AM', device: 'Chrome on MacOS', ip: '192.168.1.1' },
    { date: '2024-07-10 08:15 PM', device: 'Safari on iPhone', ip: '192.168.1.2' },
  ],
  connectedDevices: [
    { name: 'MacBook Pro', lastActive: '10:30 AM Today' },
    { name: 'iPhone 13', lastActive: '8:15 PM Yesterday' },
  ],
  apiKey: 'sk_live_abc123def456ghi789jkl',
  webhookUrl: 'https://example.com/webhooks',
  integratedServices: ['Stripe', 'Shopify'],
  dataExportEnabled: true,
  gdprCompliance: true,
  privacyLevel: 'private' as const,
  cookiePreferences: {
    analytics: true,
    marketing: false,
    essential: true,
  },
  emailFrequency: 'daily' as const,
  emailDigest: true,
  notificationEmails: true,
  marketingEmails: false,
  timezone: 'America/New_York',
  taxRegion: 'US-NY',
  complianceRegion: 'US',
  apiRateLimit: 1000,
  webhookRetries: 3,
  dataRetentionDays: 365,
  lowStockAlerts: true,
  orderNotifications: true,
  weeklyReports: false,
  systemUpdates: true,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...initialState,
      updateProfile: (data) => set((state) => ({ ...state, ...data })),
      updateTheme: (data) => set((state) => ({ ...state, ...data })),
      updateBusiness: (data) => set((state) => ({ ...state, ...data })),
      updatePayments: (data) => set((state) => ({ ...state, ...data })),
      updateSecurity: (data) => set((state) => ({ ...state, ...data })),
      updateIntegrations: (data) => set((state) => ({ ...state, ...data })),
      updatePrivacy: (data) => set((state) => ({ ...state, ...data })),
      updateEmail: (data) => set((state) => ({ ...state, ...data })),
      updateRegional: (data) => set((state) => ({ ...state, ...data })),
      updateAdvanced: (data) => set((state) => ({ ...state, ...data })),
      resetSettings: () => set(initialState),
    }),
    {
      name: 'settings-store',
    }
  )
)
