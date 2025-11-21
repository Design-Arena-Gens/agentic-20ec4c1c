'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiMail, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import toast from 'react-hot-toast'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const { language } = useStore()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const t = {
    forgotPassword: language === 'ar' ? 'نسيت كلمة المرور' : 'Forgot Password',
    subtitle:
      language === 'ar'
        ? 'أدخل بريدك الإلكتروني لإعادة تعيين كلمة المرور'
        : 'Enter your email to reset your password',
    email: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
    send: language === 'ar' ? 'إرسال' : 'Send',
    backToLogin: language === 'ar' ? 'العودة لتسجيل الدخول' : 'Back to Login',
    success:
      language === 'ar'
        ? 'تم إرسال رابط إعادة التعيين إلى بريدك'
        : 'Reset link sent to your email',
    checkEmail: language === 'ar' ? 'تحقق من بريدك الإلكتروني' : 'Check your email',
    sentMessage:
      language === 'ar'
        ? 'لقد أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني'
        : 'We have sent a password reset link to your email',
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Simulate sending reset email
      await new Promise((resolve) => setTimeout(resolve, 1500))
      toast.success(t.success)
      setSent(true)
    } catch (error) {
      toast.error('Error sending reset email')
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

        {/* Forgot Password Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {!sent ? (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                {t.forgotPassword}
              </h2>
              <p className="text-gray-600 mb-6 text-center">{t.subtitle}</p>

              <form onSubmit={handleSubmit} className="space-y-4">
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

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? '...' : t.send}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiMail size={40} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {t.checkEmail}
              </h2>
              <p className="text-gray-600 mb-6">{t.sentMessage}</p>
              <p className="text-sm text-gray-500 mb-6">{email}</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold"
            >
              {language === 'ar' ? (
                <FiArrowRight size={20} />
              ) : (
                <FiArrowLeft size={20} />
              )}
              {t.backToLogin}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
