import { Plus, Edit2, Trash2 } from 'lucide-react';

export function AdminMenuView() {
  const products = [
    {
      id: 1,
      name: 'Palov',
      category: 'Asosiy taomlar',
      price: '15,000',
      image: '🍚',
      promotion: true,
      sales: 342,
    },
    {
      id: 2,
      name: 'Kabob',
      category: 'Asosiy taomlar',
      price: '18,000',
      image: '🍖',
      promotion: false,
      sales: 287,
    },
    {
      id: 3,
      name: 'Lavash',
      category: 'Sendvich',
      price: '7,000',
      image: '🌯',
      promotion: true,
      sales: 256,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Menyu</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold">
          <Plus size={20} />
          Taom qo'shish
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl p-4 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="text-4xl">{product.image}</div>
              {product.promotion && (
                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded">
                  AKSIYA
                </span>
              )}
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">{product.name}</h3>
            <p className="text-sm text-slate-600 mb-3">{product.category}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-orange-600">{product.price} so'm</span>
              <span className="text-sm text-slate-500">{product.sales} sotilgan</span>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 p-2 text-blue-600 border-2 border-blue-200 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                <Edit2 size={18} />
                <span className="text-sm font-semibold">Tahrir</span>
              </button>
              <button className="flex-1 p-2 text-red-600 border-2 border-red-200 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                <Trash2 size={18} />
                <span className="text-sm font-semibold">O'chirish</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
