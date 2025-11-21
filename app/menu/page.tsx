'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useStore } from '@/lib/store'
import { menuItems, categories } from '@/lib/data'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'

function MenuContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { language } = useStore()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    const category = searchParams.get('category')
    if (category) {
      setSelectedCategory(category)
    }
  }, [searchParams])

  const t = {
    menu: language === 'ar' ? 'القائمة' : 'Menu',
    all: language === 'ar' ? 'الكل' : 'All',
    sar: language === 'ar' ? 'ر.س' : 'SAR',
  }

  const filteredItems =
    selectedCategory === 'all'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="container-page bg-gray-50">
      <Header title={t.menu} />

      <div className="max-w-lg mx-auto px-4 py-6">
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            {t.all}
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {language === 'ar' ? category.nameAr : category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(`/item/${item.id}`)}
              className="card hover:scale-105 transition-transform"
            >
              <img
                src={item.image}
                alt={language === 'ar' ? item.nameAr : item.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-base mb-2 line-clamp-1">
                  {language === 'ar' ? item.nameAr : item.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {language === 'ar' ? item.descriptionAr : item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-orange-600 font-bold">
                    {item.price} {t.sar}
                  </span>
                  <span className="text-2xl">{categories.find(c => c.id === item.category)?.icon}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {language === 'ar' ? 'لا توجد عناصر' : 'No items found'}
            </p>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <MenuContent />
    </Suspense>
  )
}
