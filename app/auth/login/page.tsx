'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiMail, FiLock } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()
  const { setUser, language } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const t = {
    login: language === 'ar' ? 'تسجيل الدخول' : 'Login',
    email: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
    password: language === 'ar' ? 'كلمة المرور' : 'Password',
    forgotPassword: language === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?',
    noAccount: language === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?",
    register: language === 'ar' ? 'سجل الآن' : 'Register',
    welcome: language === 'ar' ? 'مرحباً بعودتك' : 'Welcome Back',
    subtitle: language === 'ar' ? 'سجل دخولك للمتابعة' : 'Login to continue',
    success: language === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Login successful',
    error: language === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password',
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // For demo purposes, use simple validation
      if (email && password.length >= 6) {
        // Simulate user login
        setUser({
          id: '1',
          email: email,
          name: email.split('@')[0],
        })
        toast.success(t.success)
        router.push('/')
      } else {
        toast.error(t.error)
      }
    } catch (error) {
      toast.error(t.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">حلو ومالح</h1>
          <p className="text-orange-100 text-lg">Sweet & Salty</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            {t.welcome}
          </h2>
          <p className="text-gray-600 mb-6 text-center">{t.subtitle}</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.email}
              </label>
              <div className="relative">
                <FiMail className="absolute top-4 right-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pr-12"
                  placeholder="example@email.com"
                  required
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pr-12"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            </div>

            <div className="text-center">
              <Link
                href="/auth/forgot-password"
                className="text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                {t.forgotPassword}
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '...' : t.login}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {t.noAccount}{' '}
              <Link
                href="/auth/register"
                className="text-orange-600 hover:text-orange-700 font-semibold"
              >
                {t.register}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
