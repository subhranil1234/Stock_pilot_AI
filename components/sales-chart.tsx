'use client'

import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const chartData = [
  { date: 'Jan 1', sales: 4000, revenue: 2400 },
  { date: 'Jan 8', sales: 3000, revenue: 1398 },
  { date: 'Jan 15', sales: 2000, revenue: 9800 },
  { date: 'Jan 22', sales: 2780, revenue: 3908 },
  { date: 'Jan 29', sales: 1890, revenue: 4800 },
  { date: 'Feb 5', sales: 2390, revenue: 3800 },
  { date: 'Feb 12', sales: 3490, revenue: 4300 },
]

export function SalesChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
    >
      <h3 className="text-lg font-bold text-foreground mb-6">Sales Overview</h3>
      <ResponsiveContainer width="100%" height={300} minWidth={200}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#20b2aa" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#20b2aa" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" stroke="var(--muted-foreground)" />
          <YAxis stroke="var(--muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
          />
          <Area type="monotone" dataKey="sales" stroke="#20b2aa" fillOpacity={1} fill="url(#colorSales)" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

export function RevenueChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
    >
      <h3 className="text-lg font-bold text-foreground mb-6">Revenue Breakdown</h3>
      <ResponsiveContainer width="100%" height={300} minWidth={200}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="date" stroke="var(--muted-foreground)" />
          <YAxis stroke="var(--muted-foreground)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
          />
          <Bar dataKey="revenue" fill="#ff8c42" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
