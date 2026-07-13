'use client'

import { AppShell } from '@/components/app-shell'
import { KPICard } from '@/components/kpi-card'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { salesMetrics, salesData, topProducts } from '@/lib/mock-data'
import { DollarSign, ShoppingCart, TrendingUp, Users, Package, Target } from 'lucide-react'

export default function SalesDashboard() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sales Dashboard</h1>
          <p className="text-foreground/60 mt-2">Track your sales performance and growth metrics</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <KPICard
            title="Total Revenue"
            value={`$${salesMetrics.totalRevenue.toLocaleString('en-US', { maximumFractionDigits: 2 })}`}
            change={12.5}
            icon={DollarSign}
            color="teal"
            trend="up"
          />
          <KPICard
            title="Total Sales"
            value={salesMetrics.totalSales.toLocaleString()}
            change={8.2}
            icon={ShoppingCart}
            color="navy"
            trend="up"
          />
          <KPICard
            title="Avg Order Value"
            value={`$${salesMetrics.averageOrderValue.toFixed(2)}`}
            change={5.1}
            icon={TrendingUp}
            color="orange"
            trend="up"
          />
          <KPICard
            title="Conversion Rate"
            value={`${salesMetrics.conversionRate}%`}
            change={2.3}
            icon={Target}
            color="purple"
            trend="up"
          />
          <KPICard
            title="New Customers"
            value={salesMetrics.newCustomers.toLocaleString()}
            change={15.8}
            icon={Users}
            color="teal"
            trend="up"
          />
          <KPICard
            title="Repeat Rate"
            value={`${salesMetrics.repeatRate}%`}
            change={3.2}
            icon={Package}
            color="navy"
            trend="up"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales & Revenue Trend */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Sales & Revenue Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="sales" fill="#20b2aa" radius={[8, 8, 0, 0]} />
                <Bar dataKey="revenue" fill="#1e3a5f" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Orders Trend */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Orders Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="orders" stroke="#ff8c42" strokeWidth={3} dot={{ fill: '#ff8c42' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Top Performing Products</h3>
          <div className="space-y-4">
            {topProducts.map((product, idx) => (
              <div key={idx} className="flex items-center justify-between pb-4 border-b border-border last:border-0">
                <div className="flex-1">
                  <p className="font-medium text-foreground">{product.name}</p>
                  <p className="text-sm text-foreground/60">{product.sales.toLocaleString()} units sold</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${product.revenue.toLocaleString()}</p>
                  <p className={`text-sm ${product.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.growth > 0 ? '+' : ''}{product.growth}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
