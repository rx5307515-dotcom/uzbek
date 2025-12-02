import { Plus, Minus, Trash2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

interface CartScreenProps {
  onCheckout: () => void;
}

export function CartScreen({ onCheckout }: CartScreenProps) {
  const { language, t } = useLanguage();
  const { items, updateQuantity, removeItem, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Savatcha bo'sh</h2>
          <p className="text-slate-600">Taomlarni qo'shishni boshlang</p>
        </div>
      </div>
    );
  }

  const deliveryFee = 5000;
  const totalWithDelivery = total + deliveryFee;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="sticky top-0 bg-white border-b border-slate-200 p-4 z-10">
        <h1 className="text-2xl font-bold text-slate-900">{t('cart')}</h1>
      </div>

      <div className="flex-1 overflow-auto p-4 max-w-md mx-auto w-full">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.product_id} className="bg-white rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">{item.name}</h3>
                <button
                  onClick={() => removeItem(item.product_id)}
                  className="text-red-600 hover:text-red-700 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    className="p-1 hover:bg-slate-200 rounded transition-colors"
                  >
                    <Minus size={18} className="text-slate-600" />
                  </button>
                  <span className="px-3 font-semibold text-slate-900 min-w-[2rem] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                    className="p-1 hover:bg-slate-200 rounded transition-colors"
                  >
                    <Plus size={18} className="text-slate-600" />
                  </button>
                </div>

                <span className="font-bold text-orange-600">
                  {(item.price * item.quantity).toLocaleString()} so'm
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border-t border-slate-200 p-4 max-w-md mx-auto w-full">
        <div className="space-y-2 mb-6">
          <div className="flex justify-between text-slate-600">
            <span>Taomlar</span>
            <span>{total.toLocaleString()} so'm</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>{t('delivery')}</span>
            <span>{deliveryFee.toLocaleString()} so'm</span>
          </div>
          <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-lg text-slate-900">
            <span>Jami</span>
            <span>{totalWithDelivery.toLocaleString()} so'm</span>
          </div>
        </div>

        <button
          onClick={onCheckout}
          className="w-full py-4 rounded-2xl font-semibold text-lg bg-gradient-to-r from-orange-600 to-red-600 text-white hover:shadow-lg transition-all"
        >
          {t('checkout')}
        </button>
      </div>
    </div>
  );
}
