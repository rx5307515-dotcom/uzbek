import { Plus, Edit2, Trash2 } from 'lucide-react';

export function AdminPromotionsView() {
  const promotions = [
    {
      id: 1,
      code: 'SAVE50',
      type: 'Percent',
      value: '5%',
      minOrder: '100,000',
      expiry: '2025-12-31',
      uses: '45/100',
      active: true,
    },
    {
      id: 2,
      code: 'LUNCH2024',
      type: 'Amount',
      value: '10,000 so\'m',
      minOrder: '50,000',
      expiry: '2025-12-15',
      uses: '78/200',
      active: true,
    },
    {
      id: 3,
      code: 'WEEKEND20',
      type: 'Percent',
      value: '20%',
      minOrder: '150,000',
      expiry: '2025-12-10',
      uses: '12/50',
      active: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-900">Aksiya va Promo-kodlar</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold">
          <Plus size={20} />
          Yaratish
        </button>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Kod</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Turi</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Min Summa</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Muddati</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Foydalanish</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Holat</th>
              <th className="text-left py-4 px-6 font-semibold text-slate-600">Amal</th>
            </tr>
          </thead>
          <tbody>
            {promotions.map((promo) => (
              <tr key={promo.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="py-4 px-6">
                  <span className="font-bold text-slate-900">{promo.code}</span>
                </td>
                <td className="py-4 px-6">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                    {promo.type}
                  </span>
                </td>
                <td className="py-4 px-6 text-slate-900">{promo.minOrder}</td>
                <td className="py-4 px-6 text-slate-600">{promo.expiry}</td>
                <td className="py-4 px-6 text-slate-600">{promo.uses}</td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    promo.active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {promo.active ? 'Aktiv' : 'O\'chirilgan'}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex gap-2">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
