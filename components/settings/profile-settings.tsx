'use client'

import { useState } from 'react'
import { User, Upload } from 'lucide-react'
import { useSettingsStore } from '@/lib/store/settings'
import { motion } from 'framer-motion'
import { toast } from 'sonner'

export function ProfileSettings() {
  const { profileName, profileEmail, profilePhone, profileAddress, profileAvatar, updateProfile } =
    useSettingsStore()
  const [name, setName] = useState(profileName)
  const [email, setEmail] = useState(profileEmail)
  const [phone, setPhone] = useState(profilePhone)
  const [address, setAddress] = useState(profileAddress)

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        updateProfile({ profileAvatar: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    updateProfile({ profileName: name, profileEmail: email, profilePhone: phone, profileAddress: address })
    toast.success('Profile settings saved successfully!')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border pb-6">
      <div className="flex items-center gap-2 mb-4">
        <User size={20} className="text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Profile Settings</h2>
      </div>
      <div className="space-y-4">
        <div className="flex gap-6 items-start">
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center overflow-hidden">
              {profileAvatar ? (
                <img src={profileAvatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <User size={40} className="text-primary-foreground" />
              )}
            </div>
            <label className="cursor-pointer flex items-center gap-2 px-3 py-2 bg-muted hover:bg-muted/80 rounded-lg transition-colors text-sm font-medium">
              <Upload size={16} />
              Upload
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </label>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all"
        >
          Save Profile
        </button>
      </div>
    </motion.div>
  )
}
