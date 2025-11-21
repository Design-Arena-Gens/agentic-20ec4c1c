'use client'

import { useRouter } from 'next/navigation'
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi'
import { useStore } from '@/lib/store'
import Header from '@/components/Header'
import BottomNav from '@/components/BottomNav'
import toast from 'react-hot-toast'

export default function CartPage() {
  const router = useRouter()
  const { cart, language, updateQuantity, removeFromCart, clearCart } = useStore()

  const t = {
    cart: language === 'ar' ? 'سلة التسوق' : 'Shopping Cart',
    empty: language === 'ar' ? 'السلة فارغة' : 'Your cart is empty',
    browseManu: language === 'ar' ? 'تصفح القائمة' : 'Browse Menu',
    subtotal: language === 'ar' ? 'المجموع الفرعي' : 'Subtotal',
    delivery: language === 'ar' ? 'رسوم التوصيل' : 'Delivery Fee',
    total: language === 'ar' ? 'المجموع الكلي' : 'Total',
    checkout: language === 'ar' ? 'إتمام الطلب' : 'Checkout',
    sar: language === 'ar' ? 'ر.س' : 'SAR',
    removed: language === 'ar' ? 'تمت الإزالة من السلة' : 'Removed from cart',
    orderSuccess: language === 'ar' ? 'تم الطلب بنجاح!' : 'Order placed successfully!',
  }

  const deliveryFee = 15
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = subtotal + deliveryFee

  const handleCheckout = () => {
    toast.success(t.orderSuccess)
    clearCart()
    router.push('/')
  }

  if (cart.length === 0) {
    return (
      <div className="container-page bg-gray-50">
        <Header title={t.cart} />
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="text-8xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t.empty}</h2>
          <button
            onClick={() => router.push('/menu')}
            className="mt-6 btn-primary"
          >
            {t.browseManu}
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="container-page bg-gray-50">
      <Header title={t.cart} />

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {/* Cart Items */}
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="card p-4">
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={language === 'ar' ? item.nameAr : item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">
                    {language === 'ar' ? item.nameAr : item.name}
                  </h3>
                  <p className="text-orange-600 font-bold mb-3">
                    {item.price} {t.sar}
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, Math.max(1, item.quantity - 1))
                      }
                      className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
                      disabled={item.quantity <= 1}
                    >
                      <FiMinus size={16} />
                    </button>
                    <span className="font-bold w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => {
                    removeFromCart(item.id)
                    toast.success(t.removed)
                  }}
                  className="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors self-start"
                >
                  <FiTrash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="card p-6 space-y-3">
          <div className="flex justify-between text-gray-700">
            <span>{t.subtotal}</span>
            <span className="font-semibold">
              {subtotal.toFixed(2)} {t.sar}
            </span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>{t.delivery}</span>
            <span className="font-semibold">
              {deliveryFee} {t.sar}
            </span>
          </div>
          <div className="border-t pt-3 flex justify-between text-xl font-bold text-gray-900">
            <span>{t.total}</span>
            <span className="text-orange-600">
              {total.toFixed(2)} {t.sar}
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <button onClick={handleCheckout} className="w-full btn-primary text-lg py-4">
          {t.checkout}
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
