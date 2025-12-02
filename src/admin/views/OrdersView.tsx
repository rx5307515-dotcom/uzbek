import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type OrderStatus = 'pending' | 'cooking' | 'ready' | 'delivery' | 'done';

export function AdminOrdersView() {
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  const orders = [
    { id: '#1245', customer: 'Muhammad', status: 'cooking', items: 3, total: '520,000', time: '12:34' },
    { id: '#1244', customer: 'Fatima', status: 'ready', items: 2, total: '380,000', time: '12:15' },
    { id: '#1243', customer: 'Hassan', status: 'delivery', items: 4, total: '680,000', time: '11:45' },
    { id: '#1242', customer: 'Aysha', status: 'pending', items: 1, total: '150,000', time: '11:30' },
    { id: '#1241', customer: 'Omar', status: 'done', items: 2, total: '290,000', time: '10:45' },
  ];

  const statusLabels: Record<OrderStatus, string> = {
    pending: 'Qabul qilindi',
    cooking: 'Tayyorlanmoqda',
    ready: "Tayyor bo'ldi",
    delivery: 'Yetkazilmoqda',
    done: 'Tugadi',
  };

  const statusColors: Record<OrderStatus, string> = {
    pending: 'bg-orange-100 text-orange-700',
    cooking: 'bg-yellow-100 text-yellow-700',
    ready: 'bg-green-100 text-green-700',
    delivery: 'bg-blue-100 text-blue-700',
    done: 'bg-slate-100 text-slate-700',
  };

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            filter === 'all'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-orange-600'
          }`}
        >
          Barchasi
        </button>
        {(['pending', 'cooking', 'ready', 'delivery', 'done'] as OrderStatus[]).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              filter === status
                ? 'bg-orange-600 text-white'
                : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-orange-600'
            }`}
          >
            {statusLabels[status]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl p-4 border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-lg font-bold text-slate-900">{order.id}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status as OrderStatus]}`}>
                    {statusLabels[order.status as OrderStatus]}
                  </span>
                </div>
                <p className="text-slate-600 mb-2">{order.customer} • {order.items} taom</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-orange-600">{order.total} so'm</span>
                  <span className="text-sm text-slate-500">{order.time}</span>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ChevronDown size={24} className="text-slate-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
