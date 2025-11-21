'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useStore } from '@/lib/store'
import { categories, offers, mostOrdered } from '@/lib/data'
import BottomNav from '@/components/BottomNav'

export default function Home() {
  const router = useRouter()
  const { language, user } = useStore()
  const isRTL = language === 'ar'

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
  }, [isRTL])

  const t = {
    welcome: language === 'ar' ? 'مرحباً بك في' : 'Welcome to',
    restaurantName: 'حلو ومالح',
    subtitle: language === 'ar' ? 'Sweet & Salty' : 'Sweet & Salty',
    categories: language === 'ar' ? 'الأقسام' : 'Categories',
    mostOrdered: language === 'ar' ? 'الأكثر طلباً' : 'Most Ordered',
    offers: language === 'ar' ? 'العروض والخصومات' : 'Offers & Discounts',
    addToCart: language === 'ar' ? 'أضف للسلة' : 'Add to Cart',
    sar: language === 'ar' ? 'ر.س' : 'SAR',
  }

  return (
    <div className="container-page bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-8 px-4">
        <div className="max-w-lg mx-auto text-center">
          <h1 className="text-4xl font-bold mb-2">{t.restaurantName}</h1>
          <p className="text-orange-100 text-lg">{t.subtitle}</p>
          <p className="text-white/90 mt-4 text-lg">{t.welcome}</p>
          {user && (
            <p className="text-white/80 mt-2">
              {language === 'ar' ? 'مرحباً' : 'Hello'}, {user.name}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-8">
        {/* Categories */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">{t.categories}</h2>
          <div className="grid grid-cols-2 gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => router.push(`/menu?category=${category.id}`)}
                className="card p-6 flex flex-col items-center gap-3 hover:scale-105 transition-transform"
              >
                <span className="text-5xl">{category.icon}</span>
                <span className="font-semibold text-gray-900">
                  {language === 'ar' ? category.nameAr : category.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Offers */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">{t.offers}</h2>
          <div className="space-y-4">
            {offers.map((offer) => (
              <div key={offer.id} className="card overflow-hidden">
                <div className="relative h-40">
                  <img
                    src={offer.image}
                    alt={language === 'ar' ? offer.titleAr : offer.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full font-bold">
                    {offer.discount}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg">
                    {language === 'ar' ? offer.titleAr : offer.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Most Ordered */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">{t.mostOrdered}</h2>
          <div className="grid gap-4">
            {mostOrdered.map((item) => (
              <div key={item.id} className="card">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={language === 'ar' ? item.nameAr : item.name}
                    className="w-28 h-28 object-cover"
                  />
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg mb-1">
                        {language === 'ar' ? item.nameAr : item.name}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {language === 'ar' ? item.descriptionAr : item.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-orange-600 font-bold text-lg">
                        {item.price} {t.sar}
                      </span>
                      <button
                        onClick={() => router.push(`/item/${item.id}`)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                      >
                        {t.addToCart}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  )
}
