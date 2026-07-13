'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  LayoutDashboard,
  Package,
  Inbox,
  Tag,
  TrendingUp,
  ShoppingCart,
  TrendingDown,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  FileText,
  Wand2,
  BookOpen,
  BarChart3,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Inventory', href: '/inventory', icon: Inbox },
  { name: 'Categories', href: '/categories', icon: Tag },
  { name: 'Sales', href: '/sales', icon: TrendingUp },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Invoices', href: '/invoices', icon: FileText },
  { name: 'Invoice Builder', href: '/invoice-builder', icon: Wand2 },
  { name: 'Purchases', href: '/purchases', icon: ShoppingCart },
  { name: 'Suppliers', href: '/suppliers', icon: TrendingDown },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'AI Insights', href: '/ai-insights', icon: Sparkles },
  { name: 'Handover', href: '/handover', icon: BookOpen },
]

const secondary = [
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Logout', href: '#', icon: LogOut },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    setIsOpen(false)
    toast.success('Logged out successfully!')
    router.push('/')
  }

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg hover:bg-muted"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile backdrop overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 h-screen w-64 bg-card border-r border-border transition-transform duration-300 ease-out z-40',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-20 flex items-center px-6 border-b border-border">
            <img src="/logo.png" alt="StockPilot AI" className="h-12 w-auto" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium',
                  isActive(item.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                )}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Secondary navigation */}
          <div className="p-3 border-t border-border space-y-2">
            {secondary.map((item) => 
              item.name === 'Settings' ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium',
                    isActive(item.href)
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                  )}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </Link>
              ) : (
                <button
                  key={item.href}
                  onClick={handleLogout}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium w-full',
                    'text-foreground/70 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20'
                  )}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </button>
              )
            )}
          </div>
        </div>
      </aside>
    </>
  )
}
