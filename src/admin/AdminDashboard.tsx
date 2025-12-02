import { useState } from 'react';
import { BarChart3, UtensilsCrossed, Inbox, Grid3x3, Zap } from 'lucide-react';
import { AdminDashboardView } from './views/DashboardView';
import { AdminOrdersView } from './views/OrdersView';
import { AdminMenuView } from './views/MenuView';
import { AdminReservationsView } from './views/ReservationsView';
import { AdminPromotionsView } from './views/PromotionsView';

type AdminTab = 'dashboard' | 'orders' | 'menu' | 'reservations' | 'promotions';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 bg-white border-b border-slate-200 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold text-slate-900">Admin Panel</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-5 gap-2 mb-8">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'orders', label: 'Buyurtmalar', icon: Inbox },
            { id: 'menu', label: 'Menyu', icon: UtensilsCrossed },
            { id: 'reservations', label: 'Rezervatsiya', icon: Grid3x3 },
            { id: 'promotions', label: 'Aksiya', icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-orange-600 text-white'
                    : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-orange-600'
                }`}
              >
                <Icon size={20} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'dashboard' && <AdminDashboardView />}
        {activeTab === 'orders' && <AdminOrdersView />}
        {activeTab === 'menu' && <AdminMenuView />}
        {activeTab === 'reservations' && <AdminReservationsView />}
        {activeTab === 'promotions' && <AdminPromotionsView />}
      </div>
    </div>
  );
}
