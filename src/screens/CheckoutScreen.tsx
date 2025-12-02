import { MapPin, Clock, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

interface CheckoutScreenProps {
  onOrderComplete: () => void;
}

export function CheckoutScreen({ onOrderComplete }: CheckoutScreenProps) {
  const { t } = useLanguage();
  const { items, total, clearCart } = useCart();
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [address, setAddress] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const deliveryFee = deliveryType === 'delivery' ? 5000 : 0;
  const totalWithDelivery = total + deliveryFee - discount;

  const handleApplyPromo = () => {
    if (promoCode === 'SAVE50') {
      setDiscount(total * 0.05);
    }
  };

  const handleOrderSubmit = () => {
    console.log({
      items,
      deliveryType,
      paymentMethod,
      address,
      total: totalWithDelivery,
    });

    clearCart();
    onOrderComplete();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="sticky top-0 bg-white border-b border-slate-200 p-4 z-10">
        <h1 className="text-2xl font-bold text-slate-900">{t('checkout')}</h1>
      </div>

      <div className="flex-1 overflow-auto p-4 max-w-md mx-auto w-full">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-4">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <MapPin size={20} className="text-orange-600" />
              Yetkazib berish
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setDeliveryType('delivery')}
                className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                  deliveryType === 'delivery'
                    ? 'border-orange-600 bg-orange-50'
                    : 'border-slate-200 hover:border-orange-600'
                }`}
              >
                <div className="font-semibold text-slate-900">{t('delivery')}</div>
                <div className="text-sm text-slate-600">5000 so'm</div>
              </button>
              <button
                onClick={() => setDeliveryType('pickup')}
                className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                  deliveryType === 'pickup'
                    ? 'border-orange-600 bg-orange-50'
                    : 'border-slate-200 hover:border-orange-600'
                }`}
              >
                <div className="font-semibold text-slate-900">{t('pickup')}</div>
                <div className="text-sm text-slate-600">Bepul</div>
              </button>
            </div>

            {deliveryType === 'delivery' && (
              <input
                type="text"
                placeholder="Manzilni kiriting"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full mt-4 p-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-orange-600"
              />
            )}
          </div>

          <div className="bg-white rounded-2xl p-4">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <CreditCard size={20} className="text-orange-600" />
              To'lov turi
            </h3>
            <div className="space-y-3">
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                  paymentMethod === 'cash'
                    ? 'border-orange-600 bg-orange-50'
                    : 'border-slate-200 hover:border-orange-600'
                }`}
              >
                <div className="font-semibold text-slate-900">Naqd pul</div>
              </button>
              <button
                onClick={() => setPaymentMethod('card')}
                className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                  paymentMethod === 'card'
                    ? 'border-orange-600 bg-orange-50'
                    : 'border-slate-200 hover:border-orange-600'
                }`}
              >
                <div className="font-semibold text-slate-900">Karta / Online</div>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4">
            <h3 className="font-semibold text-slate-900 mb-3">Promo kod</h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="SAVE50"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                className="flex-1 p-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-orange-600"
              />
              <button
                onClick={handleApplyPromo}
                className="px-4 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors font-semibold"
              >
                Qo'llash
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-orange-600" />
              Vaqt
            </h3>
            <div className="p-3 bg-slate-50 rounded-xl text-slate-700">
              30-40 daqiqa
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-slate-200 p-4 max-w-md mx-auto w-full">
        <div className="space-y-2 mb-6 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Taomlar</span>
            <span>{total.toLocaleString()} so'm</span>
          </div>
          {deliveryFee > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>{t('delivery')}</span>
              <span>{deliveryFee.toLocaleString()} so'm</span>
            </div>
          )}
          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Chegirma</span>
              <span>-{discount.toLocaleString()} so'm</span>
            </div>
          )}
          <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-lg text-slate-900">
            <span>Jami</span>
            <span>{totalWithDelivery.toLocaleString()} so'm</span>
          </div>
        </div>

        <button
          onClick={handleOrderSubmit}
          disabled={deliveryType === 'delivery' && !address}
          className="w-full py-4 rounded-2xl font-semibold text-lg bg-gradient-to-r from-orange-600 to-red-600 text-white hover:shadow-lg transition-all disabled:opacity-50"
        >
          Buyurtmani rasmiylashtirish
        </button>
      </div>
    </div>
  );
}
