'use client'

import { useRouter } from 'next/navigation'
import { FiGlobe, FiBell, FiMail, FiUser, FiLogOut, FiLogIn } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const router = useRouter()
  const { language, setLanguage, notifications, toggleNotifications, user, setUser } = useStore()

  const t = {
    settings: language === 'ar' ? 'الإعدادات' : 'Settings',
    language: language === 'ar' ? 'اللغة' : 'Language',
    notifications: language === 'ar' ? 'الإشعارات' : 'Notifications',
    contactUs: language === 'ar' ? 'اتصل بنا' : 'Contact Us',
    profile: language === 'ar' ? 'الملف الشخصي' : 'Profile',
    login: language === 'ar' ? 'تسجيل الدخول' : 'Login',
    logout: language === 'ar' ? 'تسجيل الخروج' : 'Logout',
    english: 'English',
    arabic: 'العربية',
    logoutConfirm: language === 'ar' ? 'تم تسجيل الخروج' : 'Logged out successfully',
  }

  const handleLogout = () => {
    setUser(null)
    toast.success(t.logoutConfirm)
    router.push('/auth/login')
  }

  return (
    <div className="container-page bg-gray-50">
      <Header title={t.settings} />

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* Profile/Login Section */}
        {user ? (
          <div className="card p-4">
            <button
              onClick={() => router.push('/profile')}
              className="w-full flex items-center gap-4 hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <FiUser size={24} className="text-orange-600" />
              </div>
              <div className="flex-1 text-right">
                <h3 className="font-bold text-lg">{user.name}</h3>
                <p className="text-gray-600 text-sm">{user.email}</p>
              </div>
            </button>
          </div>
        ) : (
          <div className="card p-4">
            <button
              onClick={() => router.push('/auth/login')}
              className="w-full flex items-center gap-4 hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <FiLogIn size={24} className="text-orange-600" />
              </div>
              <span className="flex-1 text-right font-semibold text-lg">{t.login}</span>
            </button>
          </div>
        )}

        {/* Language */}
        <div className="card p-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <FiGlobe size={24} className="text-blue-600" />
            </div>
            <span className="flex-1 font-semibold text-lg">{t.language}</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setLanguage('ar')
                document.documentElement.dir = 'rtl'
                toast.success('تم تغيير اللغة إلى العربية')
              }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                language === 'ar'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t.arabic}
            </button>
            <button
              onClick={() => {
                setLanguage('en')
                document.documentElement.dir = 'ltr'
                toast.success('Language changed to English')
              }}
              className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t.english}
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="card p-4">
          <button
            onClick={toggleNotifications}
            className="w-full flex items-center gap-4 hover:bg-gray-50 p-2 rounded-lg transition-colors"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <FiBell size={24} className="text-purple-600" />
            </div>
            <span className="flex-1 text-right font-semibold text-lg">
              {t.notifications}
            </span>
            <div
              className={`w-14 h-8 rounded-full transition-colors ${
                notifications ? 'bg-orange-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full mt-1 transition-transform ${
                  notifications
                    ? language === 'ar'
                      ? 'translate-x-2'
                      : 'translate-x-7'
                    : language === 'ar'
                    ? 'translate-x-7'
                    : 'translate-x-1'
                }`}
              />
            </div>
          </button>
        </div>

        {/* Contact Us */}
        <div className="card p-4">
          <button
            onClick={() => {
              window.location.href = 'mailto:info@sweetandsalty.com'
            }}
            className="w-full flex items-center gap-4 hover:bg-gray-50 p-2 rounded-lg transition-colors"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <FiMail size={24} className="text-green-600" />
            </div>
            <span className="flex-1 text-right font-semibold text-lg">
              {t.contactUs}
            </span>
          </button>
        </div>

        {/* Logout */}
        {user && (
          <div className="card p-4">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 hover:bg-red-50 p-2 rounded-lg transition-colors"
            >
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <FiLogOut size={24} className="text-red-600" />
              </div>
              <span className="flex-1 text-right font-semibold text-lg text-red-600">
                {t.logout}
              </span>
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
