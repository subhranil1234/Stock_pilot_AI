'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '@/lib/store/auth'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import Image from 'next/image'
import { Outfit } from 'next/font/google'

const outfit = Outfit({ subsets: ['latin'] })

type AuthState = 'signin' | 'signup' | 'forgot'

export default function AuthPage() {
  const [authState, setAuthState] = useState<AuthState>('signin')
  const { login, signup } = useAuthStore()
  const router = useRouter()

  // Form states
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  // Password visibility
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Intro animation state
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 800))

    try {
      if (authState === 'signin') {
        if (!email || !password) throw new Error('Please fill in all fields')
        login(email)
        toast.success('Welcome back to StockPilot AI!')
        router.push('/')
      } 
      else if (authState === 'signup') {
        if (!name || !email || !password || !confirmPassword) throw new Error('Please fill in all fields')
        if (password !== confirmPassword) throw new Error('Passwords do not match')
        if (password.length < 6) throw new Error('Password must be at least 6 characters')
        signup(name, email)
        toast.success('Account created successfully! Please sign in.')
        setAuthState('signin')
        setPassword('')
        setConfirmPassword('')
      } 
      else if (authState === 'forgot') {
        if (!email) throw new Error('Please enter your email address')
        toast.success('Password reset instructions sent to your email!')
        setAuthState('signin')
      }
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Intro Animation */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background overflow-hidden"
          >
            {/* Abstract Floating Shapes */}
            <motion.div
              animate={{ 
                y: [0, -30, 0],
                rotate: [0, 45, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-64 h-64 bg-primary/20 rounded-full blur-[80px] top-1/4 left-1/4"
            />
            <motion.div
              animate={{ 
                y: [0, 40, 0],
                rotate: [0, -30, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute w-72 h-72 bg-secondary/20 rounded-full blur-[90px] bottom-1/4 right-1/4"
            />
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center relative z-10"
            >
              <motion.div 
                animate={{ 
                  boxShadow: [
                    "0px 0px 0px 0px rgba(var(--primary), 0)",
                    "0px 0px 40px 10px rgba(var(--primary), 0.2)",
                    "0px 0px 0px 0px rgba(var(--primary), 0)"
                  ],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-28 h-28 mb-8 relative rounded-[2rem] overflow-hidden shadow-2xl border border-border/50 bg-white p-4"
              >
                <Image 
                  src="/logo.png" 
                  alt="StockPilot AI Logo" 
                  fill 
                  className="object-contain p-4"
                />
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <h1 className={`text-4xl font-extrabold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary pb-1 ${outfit.className}`}>
                  StockPilot AI
                </h1>
                <p className="mt-2 text-muted-foreground font-medium tracking-wide">
                  Initializing Workspace...
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Mesh Gradient Background */}
      <div className="absolute inset-0 w-full h-full bg-background z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] bg-primary/20" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] bg-secondary/20" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full max-w-md p-6 relative z-10"
      >
        {/* Logo Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 mb-4 relative rounded-2xl overflow-hidden shadow-lg border border-border/50 bg-white">
            <Image 
              src="/logo.png" 
              alt="StockPilot AI Logo" 
              fill 
              className="object-contain p-2"
            />
          </div>
          <h1 className={`text-3xl font-extrabold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary pb-1 ${outfit.className}`}>
            StockPilot AI
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Smart Business. Smarter Growth.</p>
        </div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={authState}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl p-8 shadow-2xl"
          >
            <div className="mb-8 text-center">
              <h2 className="text-xl font-semibold text-foreground">
                {authState === 'signin' ? 'Sign in to your account' : authState === 'signup' ? 'Create an account' : 'Reset password'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {authState === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground/80 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground/80 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
              </div>

              {authState !== 'forgot' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground/80 uppercase tracking-wider">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-10 py-2.5 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {authState === 'signup' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground/80 uppercase tracking-wider">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`w-full pl-9 pr-10 py-2.5 bg-background border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 transition-all ${
                        confirmPassword && password !== confirmPassword ? 'border-red-500 focus:ring-red-500/50' : 'border-border focus:ring-primary/50'
                      }`}
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {authState === 'signin' && (
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="peer appearance-none w-4 h-4 border border-border rounded checked:border-primary checked:bg-primary transition-all cursor-pointer"
                      />
                      <div className="absolute text-primary-foreground opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <span className="text-xs text-foreground/70 group-hover:text-foreground transition-colors">Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setAuthState('forgot')}
                    className="text-xs text-primary font-medium hover:text-primary/80 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all shadow-md disabled:opacity-70 disabled:cursor-not-allowed group mt-2"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    {authState === 'signin' ? 'Sign In' : authState === 'signup' ? 'Create Account' : 'Send Reset Link'}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          {authState === 'signin' ? (
            <p>
              Don't have an account?{' '}
              <button onClick={() => setAuthState('signup')} className="text-primary font-medium hover:underline">
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button onClick={() => setAuthState('signin')} className="text-primary font-medium hover:underline">
                Sign in
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  )
}
