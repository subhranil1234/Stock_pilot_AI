export const salesMetrics = {
  totalRevenue: 145230.89,
  totalSales: 3456,
  averageOrderValue: 42.01,
  conversionRate: 3.24,
  newCustomers: 234,
  repeatRate: 67.8,
  topProduct: 'Premium Wireless Headphones',
  marketShare: 12.5,
}

export const invoices = [
  {
    id: 'INV-2024-001',
    clientName: 'Acme Corporation',
    amount: 2500.00,
    status: 'paid',
    date: '2024-01-15',
    dueDate: '2024-02-15',
    description: 'Professional Services - Q1',
  },
  {
    id: 'INV-2024-002',
    clientName: 'Tech Innovations Ltd',
    amount: 1850.50,
    status: 'pending',
    date: '2024-01-18',
    dueDate: '2024-02-18',
    description: 'Software License - Annual',
  },
  {
    id: 'INV-2024-003',
    clientName: 'Global Trading Inc',
    amount: 3200.00,
    status: 'paid',
    date: '2024-01-12',
    dueDate: '2024-02-12',
    description: 'Consulting Services',
  },
  {
    id: 'INV-2024-004',
    clientName: 'Future Systems Co',
    amount: 1200.00,
    status: 'draft',
    date: '2024-01-20',
    dueDate: '2024-02-20',
    description: 'Support Services - Monthly',
  },
  {
    id: 'INV-2024-005',
    clientName: 'Premier Retail Group',
    amount: 4500.00,
    status: 'pending',
    date: '2024-01-22',
    dueDate: '2024-02-22',
    description: 'Wholesale Distribution',
  },
]

export const salesData = [
  { month: 'Jan', sales: 28000, revenue: 35000, orders: 420 },
  { month: 'Feb', sales: 32000, revenue: 42000, orders: 480 },
  { month: 'Mar', sales: 35000, revenue: 48000, orders: 520 },
  { month: 'Apr', sales: 33000, revenue: 44000, orders: 490 },
  { month: 'May', sales: 38000, revenue: 52000, orders: 560 },
  { month: 'Jun', sales: 42000, revenue: 58000, orders: 625 },
]

export const topProducts = [
  { name: 'Premium Wireless Headphones', sales: 1250, revenue: 62500, growth: 15 },
  { name: 'Mechanical Keyboard Pro', sales: 980, revenue: 44100, growth: 8 },
  { name: '4K USB Camera', sales: 850, revenue: 42500, growth: 22 },
  { name: 'Laptop Stand Elite', sales: 720, revenue: 14400, growth: -5 },
  { name: 'USB-C Hub 7-in-1', sales: 656, revenue: 19680, growth: 12 },
]

export const customers = [
  {
    id: 1,
    name: 'Sarah Anderson',
    email: 'sarah.anderson@email.com',
    phone: '+1 (555) 234-5678',
    totalSpent: 12500,
    orders: 24,
    joinDate: '2023-03-15',
    status: 'active',
    lifetime: 'Premium',
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 345-6789',
    totalSpent: 8750,
    orders: 18,
    joinDate: '2023-05-22',
    status: 'active',
    lifetime: 'Gold',
  },
  {
    id: 3,
    name: 'Emma Thompson',
    email: 'emma.t@email.com',
    phone: '+1 (555) 456-7890',
    totalSpent: 15200,
    orders: 31,
    joinDate: '2023-01-10',
    status: 'active',
    lifetime: 'Platinum',
  },
  {
    id: 4,
    name: 'David Lopez',
    email: 'david.lopez@email.com',
    phone: '+1 (555) 567-8901',
    totalSpent: 4300,
    orders: 8,
    joinDate: '2023-11-05',
    status: 'active',
    lifetime: 'Silver',
  },
  {
    id: 5,
    name: 'Jessica White',
    email: 'jessica.w@email.com',
    phone: '+1 (555) 678-9012',
    totalSpent: 2100,
    orders: 5,
    joinDate: '2024-01-08',
    status: 'inactive',
    lifetime: 'Bronze',
  },
]

export const suppliers = [
  {
    id: 1,
    name: 'Global Electronics Ltd',
    contact: 'John Smith',
    email: 'contact@globalelec.com',
    phone: '+1 (555) 111-2222',
    products: 45,
    rating: 4.8,
    status: 'active',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Premium Materials Inc',
    contact: 'Lisa Johnson',
    email: 'supply@premiummat.com',
    phone: '+1 (555) 222-3333',
    products: 28,
    rating: 4.5,
    status: 'active',
    category: 'Materials',
  },
  {
    id: 3,
    name: 'Logistics Pro Distribution',
    contact: 'Robert Davis',
    email: 'logistics@distro.com',
    phone: '+1 (555) 333-4444',
    products: 12,
    rating: 4.9,
    status: 'active',
    category: 'Distribution',
  },
  {
    id: 4,
    name: 'Eco Packaging Solutions',
    contact: 'Amanda Green',
    email: 'sales@ecopkg.com',
    phone: '+1 (555) 444-5555',
    products: 35,
    rating: 4.3,
    status: 'inactive',
    category: 'Packaging',
  },
]

export const purchases = [
  {
    id: 'PO-2024-001',
    supplier: 'Global Electronics Ltd',
    items: 150,
    total: 18500.00,
    status: 'delivered',
    orderDate: '2024-01-10',
    deliveryDate: '2024-01-20',
  },
  {
    id: 'PO-2024-002',
    supplier: 'Premium Materials Inc',
    items: 85,
    total: 12300.50,
    status: 'shipped',
    orderDate: '2024-01-18',
    deliveryDate: '2024-02-05',
  },
  {
    id: 'PO-2024-003',
    supplier: 'Logistics Pro Distribution',
    items: 200,
    total: 28900.00,
    status: 'processing',
    orderDate: '2024-01-22',
    deliveryDate: '2024-02-10',
  },
]

// Analytics Data
export const analyticsMetrics = {
  revenue: { current: 145230.89, target: 150000, growth: 12.5 },
  orders: { current: 3456, target: 4000, growth: 8.2 },
  customers: { current: 1230, target: 1500, growth: 15.3 },
  products: { current: 324, target: 400, growth: 5.1 },
  avgOrderValue: { current: 42.01, target: 50, growth: 2.3 },
  conversionRate: { current: 3.24, target: 4.0, growth: 1.8 },
  customerLifetime: { current: 2850, target: 3500, growth: 22.1 },
  repeatRate: { current: 67.8, target: 75, growth: 3.2 },
}

export const weeklyAnalytics = [
  { week: 'Week 1', revenue: 28500, orders: 650, customers: 180 },
  { week: 'Week 2', revenue: 32100, orders: 720, customers: 210 },
  { week: 'Week 3', revenue: 35800, orders: 790, customers: 245 },
  { week: 'Week 4', revenue: 38200, orders: 840, customers: 275 },
  { week: 'Week 5', revenue: 40500, orders: 900, customers: 300 },
  { week: 'Week 6', revenue: 42800, orders: 960, customers: 320 },
]

export const categoryAnalytics = [
  { category: 'Electronics', revenue: 48200, percentage: 33 },
  { category: 'Software', revenue: 35600, percentage: 24 },
  { category: 'Services', revenue: 32100, percentage: 22 },
  { category: 'Hardware', revenue: 29330, percentage: 20 },
]

export const customerSegments = [
  { segment: 'Premium', count: 234, avgValue: 4500, retention: 94 },
  { segment: 'Standard', count: 567, avgValue: 1800, retention: 78 },
  { segment: 'Basic', count: 429, avgValue: 600, retention: 52 },
]

export const aiInsights = [
  {
    id: 1,
    type: 'forecast',
    title: 'Revenue Forecast',
    description: 'Based on current trends, projected revenue for next month is $152,000 (up 4.7%)',
    action: 'View Forecast',
    confidence: 87,
  },
  {
    id: 2,
    type: 'alert',
    title: 'Low Stock Alert',
    description: '5 products below minimum inventory threshold. Recommend immediate reordering.',
    action: 'View Inventory',
    confidence: 100,
  },
  {
    id: 3,
    type: 'opportunity',
    title: 'Cross-sell Opportunity',
    description: 'Customers who bought Premium Headphones are likely to purchase audio cables.',
    action: 'Create Campaign',
    confidence: 78,
  },
  {
    id: 4,
    type: 'insight',
    title: 'Peak Sales Time',
    description: 'Your business sees 40% more sales between 2-4 PM on weekdays.',
    action: 'Optimize Marketing',
    confidence: 92,
  },
  {
    id: 5,
    type: 'warning',
    title: 'Churn Risk',
    description: '23 customers show signs of disengagement. Target them with retention offers.',
    action: 'View At-Risk',
    confidence: 85,
  },
]

export const notifications = [
  {
    id: 1,
    type: 'order',
    title: 'New Order Received',
    message: 'Order #ORD-2024-5678 from Acme Corp for $3,500',
    timestamp: Date.now() - 1000 * 60 * 5, // 5 mins ago
    read: false,
  },
  {
    id: 2,
    type: 'payment',
    title: 'Payment Received',
    message: 'Invoice INV-2024-001 paid by Tech Innovations ($1,850.50)',
    timestamp: Date.now() - 1000 * 60 * 15, // 15 mins ago
    read: false,
  },
  {
    id: 3,
    type: 'inventory',
    title: 'Low Stock Warning',
    message: 'Product "4K USB Camera" dropped below 50 units',
    timestamp: Date.now() - 1000 * 60 * 45, // 45 mins ago
    read: true,
  },
  {
    id: 4,
    type: 'task',
    title: 'Task Completed',
    message: 'Invoice INV-2024-005 was successfully generated',
    timestamp: Date.now() - 1000 * 60 * 120, // 2 hours ago
    read: true,
  },
]

export const reportsData = [
  {
    id: 1,
    name: 'Monthly Sales Report',
    type: 'sales',
    generated: '2024-07-01',
    size: '2.4 MB',
    format: 'PDF',
    download: 124,
  },
  {
    id: 2,
    name: 'Q2 Financial Summary',
    type: 'finance',
    generated: '2024-06-30',
    size: '1.8 MB',
    format: 'Excel',
    download: 89,
  },
  {
    id: 3,
    name: 'Customer Analytics Report',
    type: 'analytics',
    generated: '2024-07-05',
    size: '3.2 MB',
    format: 'PDF',
    download: 56,
  },
  {
    id: 4,
    name: 'Inventory Status Report',
    type: 'inventory',
    generated: '2024-07-07',
    size: '1.1 MB',
    format: 'CSV',
    download: 34,
  },
]
