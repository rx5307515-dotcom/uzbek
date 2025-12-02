import { Calendar, Users, Clock } from 'lucide-react';

export function AdminReservationsView() {
  const reservations = [
    { id: '#R001', customer: 'Ali', date: '2025-12-01', time: '18:00', people: 4, table: 5, status: 'confirmed' },
    { id: '#R002', customer: 'Olim', date: '2025-12-01', time: '19:30', people: 2, table: 3, status: 'confirmed' },
    { id: '#R003', customer: 'Zainab', date: '2025-12-02', time: '20:00', people: 6, table: 1, status: 'pending' },
    { id: '#R004', customer: 'Fatima', date: '2025-12-02', time: '18:30', people: 3, table: 8, status: 'confirmed' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        <button className="px-4 py-2 bg-orange-600 text-white rounded-lg font-semibold">Barchasi</button>
        <button className="px-4 py-2 bg-white text-slate-600 border-2 border-slate-200 rounded-lg font-semibold hover:border-orange-600 transition-colors">
          Tasdiqlangan
        </button>
        <button className="px-4 py-2 bg-white text-slate-600 border-2 border-slate-200 rounded-lg font-semibold hover:border-orange-600 transition-colors">
          Kutilmoqda
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {reservations.map((res) => (
          <div key={res.id} className="bg-white rounded-2xl p-4 border border-slate-200">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="text-lg font-bold text-slate-900">{res.id}</span>
                <p className="text-slate-600">{res.customer}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                res.status === 'confirmed'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {res.status === 'confirmed' ? 'Tasdiqlangan' : 'Kutilmoqda'}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar size={16} />
                <span>{res.date}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Clock size={16} />
                <span>{res.time}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Users size={16} />
                <span>{res.people} kishi • Stol #{res.table}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 bg-green-100 text-green-700 rounded-lg font-semibold hover:bg-green-200 transition-colors text-sm">
                Tasdiqlash
              </button>
              <button className="flex-1 px-3 py-2 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 transition-colors text-sm">
                Bekor qilish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
