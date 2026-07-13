'use client'

import { Sidebar } from './sidebar'
import { Navbar } from './navbar'
import { ReactNode, useEffect, useState } from 'react'
import { useAuthStore } from '@/lib/store/auth'
import { useRouter } from 'next/navigation'

export function AppShell({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/auth')
    } else {
      setIsChecking(false)
    }
  }, [isAuthenticated, router])

  if (isChecking) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        <p className="mt-4 text-muted-foreground animate-pulse font-medium">Securing session...</p>
      </div>
    )
  }

  return (
    <div className="flex bg-background print:bg-white">
      <div className="print:hidden">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col min-h-screen md:pl-64 print:pl-0 print:min-h-0">
        <div className="print:hidden">
          <Navbar />
        </div>
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 w-full mt-20 print:mt-0 print:p-0 print:overflow-visible">
          <div className="max-w-7xl mx-auto print:max-w-none print:w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
