'use client'

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const COLORS = ['#20b2aa', '#1e3a5f', '#ff8c42', '#a78bfa']

export default function AnalyticsCharts({ weeklyAnalytics, categoryAnalytics, customerSegments }: any) {
  return (
    <>
      {/* Weekly Trend */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Performance Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyAnalytics}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="week" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }} />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#20b2aa" strokeWidth={3} dot={{ fill: '#20b2aa' }} name="Revenue" />
            <Line type="monotone" dataKey="orders" stroke="#1e3a5f" strokeWidth={3} dot={{ fill: '#1e3a5f' }} name="Orders" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Customer Growth */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Customer Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyAnalytics}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="week" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }} />
            <Legend />
            <Bar dataKey="customers" fill="#ff8c42" radius={[8, 8, 0, 0]} name="New Customers" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Revenue by Category */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Revenue by Category</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryAnalytics}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ category, percentage }) => `${category}: ${percentage}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="revenue"
            >
              {categoryAnalytics.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }}
              formatter={(value) => `$${(value as number).toLocaleString()}`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Customer Segments */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Customer Segments</h3>
        <div className="space-y-4">
          {customerSegments.map((segment: any, idx: number) => (
            <div key={idx} className="pb-4 border-b border-border last:border-0">
              <div className="flex items-center justify-between mb-2">
                <p className="font-medium text-foreground">{segment.segment}</p>
                <p className="text-sm text-muted-foreground">{segment.count} customers</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-secondary to-primary"
                    style={{ width: `${(segment.retention / 100) * 100}%` }}
                  />
                </div>
                <p className="text-sm font-semibold text-foreground w-12 text-right">{segment.retention}%</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Avg Value: ${segment.avgValue}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
