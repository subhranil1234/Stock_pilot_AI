import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Store {
  id: string
  name: string
  currency: string
}

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  status: 'Active' | 'Inactive'
}

export interface Category {
  id: string
  name: string
  description: string
  growth: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  clientName: string
  amount: number
  status: string
  date: string
  dueDate: string
  description: string
}

export interface Purchase {
  id: string
  supplier: string
  items: number
  total: number
  status: string
  orderDate: string
  deliveryDate: string
}

export interface Supplier {
  id: number
  name: string
  contact: string
  email: string
  phone: string
  products: number
  rating: number
  status: string
  category: string
}

export interface Customer {
  id: number
  name: string
  email: string
  phone: string
  totalSpent: number
  orders: number
  joinDate: string
  status: string
  lifetime: string
}

export interface InvoiceTemplate {
  name: string
  color: string
  layout: 'minimal' | 'standard' | 'modern'
  showLogo: boolean
  showBankDetails: boolean
  logoUrl?: string
  headingFontSize: number
  bodyFontSize: number
  labels: {
    title: string
    invoiceNumber: string
    billTo: string
    date: string
    dueDate: string
    item: string
    qty: string
    rate: string
    amount: string
    subtotal: string
    tax: string
    total: string
    notes: string
  }
  companyDetails: {
    name: string
    email: string
    phone: string
    address: string
    website: string
  }
  bankDetailsText: string
}

// Safe UUID generation — avoids NaN crash from numeric IDs (#4)
function genId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// Dynamic year for IDs (#2)
function currentYear(): number {
  return new Date().getFullYear()
}

export interface StoreState {
  currentStore: Store | null
  stores: Store[]
  products: Product[]
  categories: Category[]
  invoices: Invoice[]
  purchases: Purchase[]
  suppliers: Supplier[]
  customers: Customer[]
  invoiceTemplate: InvoiceTemplate

  setCurrentStore: (store: Store) => void
  setStores: (stores: Store[]) => void

  // Products
  addProduct: (product: Omit<Product, 'id'>) => void
  updateProduct: (product: Product) => void
  deleteProduct: (id: string) => void

  // Categories
  addCategory: (category: Omit<Category, 'id' | 'growth'>) => void
  updateCategory: (category: Category) => void
  deleteCategory: (id: string) => void

  // Invoices
  addInvoice: (invoice: Omit<Invoice, 'id'>) => void
  updateInvoice: (invoice: Invoice) => void
  deleteInvoice: (id: string) => void

  // Purchases
  addPurchase: (purchase: Omit<Purchase, 'id'>) => void
  deletePurchase: (id: string) => void

  // Suppliers
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void
  updateSupplier: (supplier: Supplier) => void
  deleteSupplier: (id: number) => void

  // Customers
  addCustomer: (customer: Omit<Customer, 'id'>) => void
  updateCustomer: (customer: Customer) => void
  deleteCustomer: (id: number) => void

  // Invoice Template
  updateInvoiceTemplate: (template: Partial<InvoiceTemplate>) => void

  // Full reset (for Delete Account)
  resetAllData: () => void
}

// ─── Initial Data (Single Source of Truth — #1) ─────────────────────────────

const initialProducts: Product[] = [
  { id: genId(), name: 'Premium Headphones', sku: 'PH-001', category: 'Electronics', price: 199.99, stock: 45, status: 'Active' },
  { id: genId(), name: 'Wireless Mouse', sku: 'WM-002', category: 'Electronics', price: 49.99, stock: 120, status: 'Active' },
  { id: genId(), name: 'USB-C Cable', sku: 'UC-003', category: 'Accessories', price: 19.99, stock: 250, status: 'Active' },
  { id: genId(), name: 'Phone Case', sku: 'PC-004', category: 'Accessories', price: 29.99, stock: 0, status: 'Inactive' },
  { id: genId(), name: 'Screen Protector', sku: 'SP-005', category: 'Accessories', price: 14.99, stock: 85, status: 'Active' },
  { id: genId(), name: 'Laptop Stand', sku: 'LS-006', category: 'Furniture', price: 79.99, stock: 32, status: 'Active' },
  { id: genId(), name: 'Desk Lamp', sku: 'DL-007', category: 'Furniture', price: 59.99, stock: 18, status: 'Active' },
  { id: genId(), name: 'Mechanical Keyboard', sku: 'MK-008', category: 'Electronics', price: 149.99, stock: 5, status: 'Active' },
]

const initialCategories: Category[] = [
  { id: genId(), name: 'Electronics', description: 'Computers, phones, and accessories', growth: 12.5 },
  { id: genId(), name: 'Accessories', description: 'Phone cases, cables, and more', growth: 8.2 },
  { id: genId(), name: 'Furniture', description: 'Office and home furniture', growth: 5.1 },
  { id: genId(), name: 'Software', description: 'Applications and licenses', growth: 15.8 },
]

const initialInvoices: Invoice[] = [
  { id: genId(), invoiceNumber: 'INV-2024-001', clientName: 'Acme Corporation', amount: 2500.00, status: 'paid', date: '2024-01-15', dueDate: '2024-02-15', description: 'Professional Services - Q1' },
  { id: genId(), invoiceNumber: 'INV-2024-002', clientName: 'Tech Innovations Ltd', amount: 1850.50, status: 'pending', date: '2024-01-18', dueDate: '2024-02-18', description: 'Software License - Annual' },
  { id: genId(), invoiceNumber: 'INV-2024-003', clientName: 'Global Trading Inc', amount: 3200.00, status: 'paid', date: '2024-01-12', dueDate: '2024-02-12', description: 'Consulting Services' },
  { id: genId(), invoiceNumber: 'INV-2024-004', clientName: 'Future Systems Co', amount: 1200.00, status: 'draft', date: '2024-01-20', dueDate: '2024-02-20', description: 'Support Services - Monthly' },
  { id: genId(), invoiceNumber: 'INV-2024-005', clientName: 'Premier Retail Group', amount: 4500.00, status: 'pending', date: '2024-01-22', dueDate: '2024-02-22', description: 'Wholesale Distribution' },
]

const initialPurchases: Purchase[] = [
  { id: genId(), supplier: 'Global Electronics Ltd', items: 150, total: 18500.00, status: 'delivered', orderDate: '2024-01-10', deliveryDate: '2024-01-20' },
  { id: genId(), supplier: 'Premium Materials Inc', items: 85, total: 12300.50, status: 'shipped', orderDate: '2024-01-18', deliveryDate: '2024-02-05' },
  { id: genId(), supplier: 'Logistics Pro Distribution', items: 200, total: 28900.00, status: 'processing', orderDate: '2024-01-22', deliveryDate: '2024-02-10' },
]

const initialSuppliers: Supplier[] = [
  { id: 1, name: 'Global Electronics Ltd', contact: 'John Smith', email: 'contact@globalelec.com', phone: '+1 (555) 111-2222', products: 45, rating: 4.8, status: 'active', category: 'Electronics' },
  { id: 2, name: 'Premium Materials Inc', contact: 'Lisa Johnson', email: 'supply@premiummat.com', phone: '+1 (555) 222-3333', products: 28, rating: 4.5, status: 'active', category: 'Materials' },
  { id: 3, name: 'Logistics Pro Distribution', contact: 'Robert Davis', email: 'logistics@distro.com', phone: '+1 (555) 333-4444', products: 12, rating: 4.9, status: 'active', category: 'Distribution' },
  { id: 4, name: 'Eco Packaging Solutions', contact: 'Amanda Green', email: 'sales@ecopkg.com', phone: '+1 (555) 444-5555', products: 35, rating: 4.3, status: 'inactive', category: 'Packaging' },
]

const initialCustomers: Customer[] = [
  { id: 1, name: 'Sarah Anderson', email: 'sarah.anderson@email.com', phone: '+1 (555) 234-5678', totalSpent: 12500, orders: 24, joinDate: '2023-03-15', status: 'active', lifetime: 'Premium' },
  { id: 2, name: 'Michael Chen', email: 'michael.chen@email.com', phone: '+1 (555) 345-6789', totalSpent: 8750, orders: 18, joinDate: '2023-05-22', status: 'active', lifetime: 'Gold' },
  { id: 3, name: 'Emma Thompson', email: 'emma.t@email.com', phone: '+1 (555) 456-7890', totalSpent: 15200, orders: 31, joinDate: '2023-01-10', status: 'active', lifetime: 'Platinum' },
  { id: 4, name: 'David Lopez', email: 'david.lopez@email.com', phone: '+1 (555) 567-8901', totalSpent: 4300, orders: 8, joinDate: '2023-11-05', status: 'active', lifetime: 'Silver' },
  { id: 5, name: 'Jessica White', email: 'jessica.w@email.com', phone: '+1 (555) 678-9012', totalSpent: 2100, orders: 5, joinDate: '2024-01-08', status: 'inactive', lifetime: 'Bronze' },
]

const initialInvoiceTemplate: InvoiceTemplate = {
  name: 'My Invoice Template',
  color: '#20b2aa',
  layout: 'modern',
  showLogo: true,
  showBankDetails: true,
  headingFontSize: 32,
  bodyFontSize: 12,
  labels: {
    title: 'INVOICE',
    invoiceNumber: 'Invoice #',
    billTo: 'Bill To',
    date: 'Date',
    dueDate: 'Due Date',
    item: 'Description',
    qty: 'Qty',
    rate: 'Rate',
    amount: 'Amount',
    subtotal: 'Subtotal',
    tax: 'Tax',
    total: 'Total',
    notes: 'Notes',
  },
  companyDetails: {
    name: 'StockPilot AI',
    email: 'contact@stockpilot.ai',
    phone: '+1 (555) 123-4567',
    address: '123 Business Avenue, Suite 100\nSan Francisco, CA 94107',
    website: 'www.stockpilot.ai',
  },
  bankDetailsText: 'Bank Name: First Bank\nAccount: 1234567890\n\nPlease process payment within 30 days. Thank you for your business!',
}

const getInitialState = () => ({
  currentStore: { id: '1', name: 'Main Store', currency: 'USD' } as Store,
  stores: [
    { id: '1', name: 'Main Store', currency: 'USD' },
    { id: '2', name: 'Warehouse', currency: 'USD' },
    { id: '3', name: 'Pop-up Shop', currency: 'USD' },
  ] as Store[],
  products: initialProducts,
  categories: initialCategories,
  invoices: initialInvoices,
  purchases: initialPurchases,
  suppliers: initialSuppliers,
  customers: initialCustomers,
  invoiceTemplate: initialInvoiceTemplate,
})

export const useStoreContext = create<StoreState>()(
  persist(
    (set, get) => ({
      ...getInitialState(),

      setCurrentStore: (store) => set({ currentStore: store }),
      setStores: (stores) => set({ stores }),

      // ── Products ──────────────────────────────────────────────────────────
      addProduct: (product) =>
        set((state) => {
          const newProduct: Product = { ...product, id: genId() } // #4 safe UUID
          return { products: [...state.products, newProduct] }
        }),
      updateProduct: (updated) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === updated.id ? updated : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      // ── Categories ────────────────────────────────────────────────────────
      addCategory: (category) =>
        set((state) => {
          const newCategory: Category = {
            ...category,
            id: genId(), // #4 safe UUID
            growth: 0,
          }
          return { categories: [...state.categories, newCategory] }
        }),
      updateCategory: (updated) => // #8 new action
        set((state) => ({
          categories: state.categories.map((c) => (c.id === updated.id ? updated : c)),
        })),
      deleteCategory: (id) =>
        set((state) => {
          const deletedCat = state.categories.find((c) => c.id === id)
          // #28 Orphan products by clearing their category reference
          const updatedProducts = deletedCat
            ? state.products.map((p) =>
                p.category.toLowerCase() === deletedCat.name.toLowerCase()
                  ? { ...p, category: '' }
                  : p
              )
            : state.products
          return {
            categories: state.categories.filter((c) => c.id !== id),
            products: updatedProducts,
          }
        }),

      // ── Invoices ──────────────────────────────────────────────────────────
      addInvoice: (invoice) =>
        set((state) => {
          const year = currentYear() // #2 dynamic year
          const yearInvoices = state.invoices.filter((i) =>
            i.invoiceNumber?.startsWith(`INV-${year}-`)
          )
          const lastNum = yearInvoices.length
            ? Math.max(
                ...yearInvoices.map((i) => parseInt(i.invoiceNumber?.split('-').pop() || '0'))
              )
            : 0
          const invoiceNumber = `INV-${year}-${String(lastNum + 1).padStart(3, '0')}`
          const newInvoice: Invoice = { ...invoice, id: genId(), invoiceNumber }
          return { invoices: [...state.invoices, newInvoice] }
        }),
      updateInvoice: (updated) =>
        set((state) => ({
          invoices: state.invoices.map((i) => (i.id === updated.id ? updated : i)),
        })),
      deleteInvoice: (id) =>
        set((state) => ({
          invoices: state.invoices.filter((i) => i.id !== id),
        })),

      // ── Purchases ─────────────────────────────────────────────────────────
      addPurchase: (purchase) =>
        set((state) => {
          const year = currentYear() // #2 dynamic year
          const yearPurchases = state.purchases.filter((p) =>
            p.id?.startsWith(`PO-${year}-`)
          )
          const lastNum = yearPurchases.length
            ? Math.max(
                ...yearPurchases.map((p) => parseInt(p.id?.split('-').pop() || '0'))
              )
            : 0
          const newId = `PO-${year}-${String(lastNum + 1).padStart(3, '0')}`
          const newPurchase: Purchase = { ...purchase, id: newId }
          return { purchases: [...state.purchases, newPurchase] }
        }),
      deletePurchase: (id) =>
        set((state) => ({
          purchases: state.purchases.filter((p) => p.id !== id),
        })),

      // ── Suppliers ─────────────────────────────────────────────────────────
      addSupplier: (supplier) =>
        set((state) => {
          const newId = state.suppliers.length
            ? Math.max(...state.suppliers.map((s) => s.id)) + 1
            : 1
          const newSupplier: Supplier = { ...supplier, id: newId }
          return { suppliers: [...state.suppliers, newSupplier] }
        }),
      updateSupplier: (updated) =>
        set((state) => ({
          suppliers: state.suppliers.map((s) => (s.id === updated.id ? updated : s)),
        })),
      deleteSupplier: (id) =>
        // #29 Purchases referencing deleted supplier are preserved (noted in UI toast)
        set((state) => ({
          suppliers: state.suppliers.filter((s) => s.id !== id),
        })),

      // ── Customers ─────────────────────────────────────────────────────────
      addCustomer: (customer) =>
        set((state) => {
          const newId = state.customers.length
            ? Math.max(...state.customers.map((c) => c.id)) + 1
            : 1
          const newCustomer: Customer = { ...customer, id: newId }
          return { customers: [...state.customers, newCustomer] }
        }),
      updateCustomer: (updated) =>
        set((state) => ({
          customers: state.customers.map((c) => (c.id === updated.id ? updated : c)),
        })),
      deleteCustomer: (id) =>
        set((state) => ({
          customers: state.customers.filter((c) => c.id !== id),
        })),

      // ── Invoice Template ──────────────────────────────────────────────────
      updateInvoiceTemplate: (template) =>
        set((state) => ({
          invoiceTemplate: { ...state.invoiceTemplate, ...template },
        })),

      // ── Full Reset (Delete Account) — #7 ──────────────────────────────────
      resetAllData: () => set(getInitialState()),
    }),
    {
      name: 'stockpilot-store',
      merge: (persistedState: any, currentState: StoreState) => {
        return {
          ...currentState,
          ...persistedState,
          invoiceTemplate: {
            ...currentState.invoiceTemplate,
            ...(persistedState.invoiceTemplate || {}),
            labels: {
              ...currentState.invoiceTemplate.labels,
              ...(persistedState.invoiceTemplate?.labels || {})
            },
            companyDetails: {
              ...currentState.invoiceTemplate.companyDetails,
              ...(persistedState.invoiceTemplate?.companyDetails || {})
            }
          }
        }
      }
    }
  )
)
