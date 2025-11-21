'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FiMinus, FiPlus } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import { menuItems } from '@/lib/data'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import toast from 'react-hot-toast'

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { language, addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)

  const item = menuItems.find((i) => i.id === params.id)

  if (!item) {
    return (
      <div className="container-page flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          {language === 'ar' ? 'العنصر غير موجود' : 'Item not found'}
        </p>
      </div>
    )
  }

  const t = {
    ingredients: language === 'ar' ? 'المكونات' : 'Ingredients',
    quantity: language === 'ar' ? 'الكمية' : 'Quantity',
    addToCart: language === 'ar' ? 'أضف للسلة' : 'Add to Cart',
    sar: language === 'ar' ? 'ر.س' : 'SAR',
    added: language === 'ar' ? 'تمت الإضافة إلى السلة!' : 'Added to cart!',
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(item)
    }
    toast.success(t.added)
    router.push('/cart')
  }

  return (
    <div className="container-page bg-gray-50">
      <Header
        title={language === 'ar' ? item.nameAr : item.name}
        showBack
      />

      <div className="max-w-lg mx-auto">
        {/* Item Image */}
        <div className="relative h-80">
          <img
            src={item.image}
            alt={language === 'ar' ? item.nameAr : item.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Item Details */}
        <div className="p-6 bg-white">
          <h1 className="text-3xl font-bold mb-2">
            {language === 'ar' ? item.nameAr : item.name}
          </h1>
          <p className="text-gray-600 text-lg mb-4">
            {language === 'ar' ? item.descriptionAr : item.description}
          </p>

          {/* Price */}
          <div className="flex items-center justify-between mb-6 pb-6 border-b">
            <span className="text-3xl font-bold text-orange-600">
              {item.price} {t.sar}
            </span>
          </div>

          {/* Ingredients */}
          {item.ingredients && item.ingredients.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-3">{t.ingredients}</h2>
              <div className="flex flex-wrap gap-2">
                {(language === 'ar' ? item.ingredientsAr : item.ingredients)?.map(
                  (ingredient, index) => (
                    <span
                      key={index}
                      className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
                    >
                      {ingredient}
                    </span>
                  )
                )}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3">{t.quantity}</h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                disabled={quantity <= 1}
              >
                <FiMinus size={20} />
              </button>
              <span className="text-2xl font-bold w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <FiPlus size={20} />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full btn-primary text-lg py-4"
          >
            {t.addToCart} • {item.price * quantity} {t.sar}
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
