import { useEffect, useState } from 'react';
import { Star, ShoppingBag, Search, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { ChatScreen } from './ChatScreen';

interface Product {
  id: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  price: number;
  image_url: string | null;
  is_promotion: boolean;
  promotion_price: number | null;
  average_rating: number;
  calories: number | null;
}

export function HomeScreen() {
  const { language, t } = useLanguage();
  const { addItem } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .limit(10);

      if (data) {
        setProducts(data);
      }
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  const getProductName = (product: Product) => {
    switch (language) {
      case 'ru':
        return product.name_ru;
      case 'en':
        return product.name_en;
      default:
        return product.name_uz;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 bg-white border-b border-slate-200 p-4 z-10">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 mb-3">
            <Search size={20} className="text-slate-500" />
            <input
              type="text"
              placeholder={t('menu')}
              className="flex-1 bg-transparent focus:outline-none text-slate-900"
            />
          </div>
          <button
            onClick={() => setShowChat(true)}
            className="w-full flex items-center justify-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold hover:bg-orange-200 transition-colors"
          >
            <MessageCircle size={18} />
            Yordam kerak?
          </button>
        </div>
      </div>

      <div className="p-4 max-w-md mx-auto">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-6 text-white mb-8">
          <h2 className="text-2xl font-bold mb-2">Bugungi Aksiya</h2>
          <p className="text-orange-100">50% gacha chegirma</p>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mb-4">{t('recommended')}</h3>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-200 h-40 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4 p-4">
                  <div className="w-24 h-24 bg-slate-200 rounded-xl flex-shrink-0">
                    {product.image_url && (
                      <img
                        src={product.image_url}
                        alt={getProductName(product)}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">
                      {getProductName(product)}
                    </h4>

                    <div className="flex items-center gap-2 mb-2">
                      <Star size={16} className="fill-orange-500 text-orange-500" />
                      <span className="text-sm text-slate-600">
                        {product.average_rating.toFixed(1)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        {product.is_promotion ? (
                          <div className="flex gap-2 items-center">
                            <span className="font-bold text-slate-900">
                              {product.promotion_price?.toLocaleString()} so'm
                            </span>
                            <span className="text-sm text-slate-400 line-through">
                              {product.price.toLocaleString()}
                            </span>
                          </div>
                        ) : (
                          <span className="font-bold text-slate-900">
                            {product.price.toLocaleString()} so'm
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          addItem({
                            product_id: product.id,
                            name: getProductName(product),
                            price: product.is_promotion
                              ? product.promotion_price || product.price
                              : product.price,
                            quantity: 1,
                          })
                        }
                        className="bg-orange-600 text-white p-2 rounded-lg hover:bg-orange-700 transition-colors"
                      >
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showChat && <ChatScreen onClose={() => setShowChat(false)} />}
    </div>
  );
}
