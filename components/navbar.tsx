'use client'

import { Bell, Sun, Moon, Home } from 'lucide-react'
import { useTheme } from 'next-themes'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CommandPalette } from './command-palette'
import { NotificationsCenter } from './notifications-center'
import { useSettingsStore } from '@/lib/store/settings'
import { useAuthStore } from '@/lib/store/auth'
import { LogOut, User as UserIcon, Settings } from 'lucide-react'

export function Navbar() {
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const { profileAvatar, profileName, profileEmail } = useSettingsStore()
  const { logout } = useAuthStore()

  const getBreadcrumbs = () => {
    if (pathname === '/') return []
    const segments = pathname.split('/').filter(Boolean)
    return segments.map((segment, index) => ({
      label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
      href: '/' + segments.slice(0, index + 1).join('/')
    }))
  }

  const breadcrumbs = getBreadcrumbs()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Listen for Cmd+K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setShowCommandPalette((prev) => !prev)
      }
      if (e.key === 'Escape') {
        setShowCommandPalette(false)
        setShowNotifications(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 md:left-64 bg-card/85 backdrop-blur-md border-b border-border z-40 flex items-center pl-14 sm:pl-3 md:pl-6 pr-3 sm:pr-6">
        <div className="flex items-center justify-between w-full gap-3 sm:gap-6 lg:gap-8">
          {/* Left section - Breadcrumbs */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Link href="/" className="flex items-center gap-1 p-2 hover:bg-muted rounded-lg transition-colors flex-shrink-0">
              <Home size={18} className="text-muted-foreground hover:text-foreground" />
            </Link>
            <span className="text-muted-foreground text-sm">/</span>
            {breadcrumbs.length > 0 ? (
              <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
                {breadcrumbs.map((crumb, index) => (
                  <div key={crumb.href} className="flex items-center gap-2">
                    {index > 0 && <span className="text-muted-foreground text-sm">/</span>}
                    <Link
                      href={crumb.href}
                      className="text-sm font-semibold text-foreground/80 hover:text-foreground transition-colors truncate"
                    >
                      {crumb.label}
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-sm font-semibold text-foreground">Dashboard</span>
            )}
          </div>

          {/* Right section - Actions */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto flex-shrink-0">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications((prev) => !prev)}
                className="p-2 hover:bg-muted rounded-lg transition-colors relative"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </button>
              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                  />
                  <div className="absolute right-0 top-12 z-50 w-80 sm:w-96">
                    <NotificationsCenter isOpen={true} onClose={() => setShowNotifications(false)} />
                  </div>
                </>
              )}
            </div>

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            {/* Profile */}
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu((prev) => !prev)}
                className="flex items-center justify-center gap-2 px-2 sm:px-3 py-1 hover:bg-muted rounded-lg sm:ml-2"
              >
                {profileAvatar ? (
                  <img src={profileAvatar} alt="Profile" className="w-8 h-8 rounded-full object-cover border-2 border-primary/20" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold shadow-inner">
                    {profileName ? profileName.charAt(0).toUpperCase() : 'SP'}
                  </div>
                )}
              </button>
              
              {showProfileMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowProfileMenu(false)}
                  />
                  <div className="absolute right-0 top-12 z-50 w-56 bg-card border border-border rounded-xl shadow-xl overflow-hidden py-2 animate-in fade-in slide-in-from-top-2">
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-sm font-semibold text-foreground truncate">{profileName}</p>
                      <p className="text-xs text-muted-foreground truncate">{profileEmail}</p>
                    </div>
                    <div className="py-1">
                      <Link 
                        href="/settings" 
                        onClick={() => setShowProfileMenu(false)}
                        className="flex items-center gap-3 px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <Settings size={16} className="text-muted-foreground" />
                        Settings
                      </Link>
                      <button 
                        onClick={() => {
                          setShowProfileMenu(false)
                          logout()
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut size={16} />
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Command Palette */}
      {showCommandPalette && (
        <CommandPalette onClose={() => setShowCommandPalette(false)} />
      )}
    </>
  )
}
