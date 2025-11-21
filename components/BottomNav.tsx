'use client'

import { usePathname, useRouter } from 'next/navigation'
import { FiHome, FiShoppingBag, FiShoppingCart, FiSettings } from 'react-icons/fi'
import { useStore } from '@/lib/store'

export default function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()
  const { cart, language } = useStore()

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const navItems = [
    {
      icon: FiHome,
      label: language === 'ar' ? 'الرئيسية' : 'Home',
      path: '/'
    },
    {
      icon: FiShoppingBag,
      label: language === 'ar' ? 'القائمة' : 'Menu',
      path: '/menu'
    },
    {
      icon: FiShoppingCart,
      label: language === 'ar' ? 'السلة' : 'Cart',
      path: '/cart',
      badge: cartCount
    },
    {
      icon: FiSettings,
      label: language === 'ar' ? 'الإعدادات' : 'Settings',
      path: '/settings'
    },
  ]

  if (pathname?.startsWith('/auth')) return null

  return (
    <nav className="bottom-nav">
      <div className="max-w-lg mx-auto flex items-center justify-around py-3">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path

          return (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center gap-1 px-4 py-2 relative transition-colors ${
                isActive ? 'text-orange-500' : 'text-gray-600'
              }`}
            >
              <div className="relative">
                <Icon size={24} />
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
