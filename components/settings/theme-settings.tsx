'use client'

import { useState } from 'react'
import { Palette, Sun, Moon, Monitor } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { useTheme } from 'next-themes'

export function ThemeSettings() {
  const { theme, language, colorScheme, updateTheme } = useSettingsStore()
  const [selectedTheme, setSelectedTheme] = useState<'light' | 'dark' | 'system'>(theme)
  const [selectedLanguage, setSelectedLanguage] = useState(language)
  const [selectedColorScheme, setSelectedColorScheme] = useState(colorScheme)
  const { setTheme } = useTheme()

  const handleSave = () => {
    updateTheme({
      theme: selectedTheme,
      language: selectedLanguage,
      colorScheme: selectedColorScheme,
    })
    
    // Apply changes immediately
    setTheme(selectedTheme)
    document.documentElement.lang = selectedLanguage
    
    toast.success('Theme settings saved successfully!')
  }

  const themeOptions = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ]

  const colorSchemes = ['default', 'blue', 'green', 'purple']

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <Palette size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Display & Theme</h2>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Theme</label>
          <div className="grid grid-cols-3 gap-3">
            {themeOptions.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setSelectedTheme(id as 'light' | 'dark' | 'system')}
                className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
                  selectedTheme === id ? 'border-primary bg-primary/10' : 'border-border hover:border-border/80'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="it">Italiano</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Color Scheme</label>
          <div className="grid grid-cols-4 gap-3">
            {colorSchemes.map((scheme) => (
              <button
                key={scheme}
                onClick={() => setSelectedColorScheme(scheme as any)}
                className={`p-3 rounded-lg border-2 transition-all font-medium capitalize ${
                  selectedColorScheme === scheme ? 'border-primary bg-primary/10' : 'border-border hover:border-border/80'
                }`}
              >
                <div
                  className={`w-full h-6 rounded mb-2 ${
                    scheme === 'default'
                      ? 'bg-blue-500'
                      : scheme === 'blue'
                        ? 'bg-blue-600'
                        : scheme === 'green'
                          ? 'bg-green-500'
                          : 'bg-purple-500'
                  }`}
                />
                {scheme}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Theme Settings
        </button>
      </div>
    </motion.div>
  )
}
