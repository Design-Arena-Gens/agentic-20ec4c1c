'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiUser, FiMail, FiPhone, FiMapPin, FiSave } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const router = useRouter()
  const { user, setUser, language } = useStore()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || '',
    })
  }, [user, router])

  const t = {
    profile: language === 'ar' ? 'الملف الشخصي' : 'Profile',
    name: language === 'ar' ? 'الاسم' : 'Name',
    email: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
    phone: language === 'ar' ? 'رقم الجوال' : 'Phone Number',
    address: language === 'ar' ? 'العنوان' : 'Address',
    save: language === 'ar' ? 'حفظ التغييرات' : 'Save Changes',
    success: language === 'ar' ? 'تم حفظ التغييرات بنجاح' : 'Changes saved successfully',
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate saving to backend
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setUser({
        id: user!.id,
        ...formData,
      })

      toast.success(t.success)
    } catch (error) {
      toast.error('Error saving changes')
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <div className="container-page bg-gray-50">
      <Header title={t.profile} showBack />

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Profile Avatar */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="card p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.name}
            </label>
            <div className="relative">
              <FiUser className="absolute top-4 right-4 text-gray-400" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="input-field pr-12"
                required
              />
            </div>
          </div>

          <div className="card p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.email}
            </label>
            <div className="relative">
              <FiMail className="absolute top-4 right-4 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="input-field pr-12"
                required
              />
            </div>
          </div>

          <div className="card p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.phone}
            </label>
            <div className="relative">
              <FiPhone className="absolute top-4 right-4 text-gray-400" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="input-field pr-12"
              />
            </div>
          </div>

          <div className="card p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.address}
            </label>
            <div className="relative">
              <FiMapPin className="absolute top-4 right-4 text-gray-400" />
              <textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="input-field pr-12 min-h-[100px]"
                placeholder={
                  language === 'ar' ? 'أدخل عنوانك' : 'Enter your address'
                }
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <FiSave size={20} />
            {loading ? '...' : t.save}
          </button>
        </form>
      </div>

      <BottomNav />
    </div>
  )
}
