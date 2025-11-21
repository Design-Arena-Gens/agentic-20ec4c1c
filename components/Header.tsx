'use client'

import { useRouter } from 'next/navigation'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { useStore } from '@/lib/store'

interface HeaderProps {
  title: string
  showBack?: boolean
}

export default function Header({ title, showBack = false }: HeaderProps) {
  const router = useRouter()
  const { language } = useStore()
  const isRTL = language === 'ar'

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-lg mx-auto px-4 py-4 flex items-center gap-4">
        {showBack && (
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            {isRTL ? <FiArrowRight size={24} /> : <FiArrowLeft size={24} />}
          </button>
        )}
        <h1 className="text-xl font-bold text-gray-900 flex-1">{title}</h1>
      </div>
    </header>
  )
}
