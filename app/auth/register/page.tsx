'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const router = useRouter()
  const { setUser, language } = useStore()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)

  const t = {
    register: language === 'ar' ? 'إنشاء حساب جديد' : 'Create Account',
    name: language === 'ar' ? 'الاسم' : 'Name',
    email: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
    phone: language === 'ar' ? 'رقم الجوال' : 'Phone Number',
    password: language === 'ar' ? 'كلمة المرور' : 'Password',
    confirmPassword: language === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password',
    haveAccount: language === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?',
    login: language === 'ar' ? 'سجل دخول' : 'Login',
    createAccount: language === 'ar' ? 'إنشاء حساب' : 'Create Account',
    success: language === 'ar' ? 'تم إنشاء الحساب بنجاح' : 'Account created successfully',
    passwordMismatch: language === 'ar' ? 'كلمة المرور غير متطابقة' : 'Passwords do not match',
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      toast.error(t.passwordMismatch)
      return
    }

    setLoading(true)

    try {
      // Simulate account creation
      setUser({
        id: '1',
        email: formData.email,
        name: formData.name,
        phone: formData.phone,
      })
      toast.success(t.success)
      router.push('/')
    } catch (error) {
      toast.error('Error creating account')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">حلو ومالح</h1>
          <p className="text-orange-100 text-lg">Sweet & Salty</p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            {t.register}
          </h2>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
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
                  placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                  required
                />
              </div>
            </div>

            <div>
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
                  placeholder="example@email.com"
                  required
                />
              </div>
            </div>

            <div>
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
                  placeholder="05xxxxxxxx"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.password}
              </label>
              <div className="relative">
                <FiLock className="absolute top-4 right-4 text-gray-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="input-field pr-12"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.confirmPassword}
              </label>
              <div className="relative">
                <FiLock className="absolute top-4 right-4 text-gray-400" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, confirmPassword: e.target.value })
                  }
                  className="input-field pr-12"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '...' : t.createAccount}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {t.haveAccount}{' '}
              <Link
                href="/auth/login"
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                {t.login}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
