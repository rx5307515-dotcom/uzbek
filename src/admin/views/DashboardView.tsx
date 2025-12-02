import { TrendingUp, Users, ShoppingCart, Zap } from 'lucide-react';

export function AdminDashboardView() {
  const stats = [
    {
      label: "Bugungi buyurtmalar",
      value: "127",
      change: "+12%",
      icon: ShoppingCart,
      color: "orange",
    },
    {
      label: "Bugungi tushum",
      value: "12,450,000",
      change: "+8%",
      unit: "so'm",
      icon: TrendingUp,
      color: "green",
    },
    {
      label: "Faol foydalanuvchilar",
      value: "3,542",
      change: "+5%",
      icon: Users,
      color: "blue",
    },
    {
      label: "Aksiya",
      value: "3",
      change: "Aktiv",
      icon: Zap,
      color: "red",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClass = {
            orange: "bg-orange-100 text-orange-600",
            green: "bg-green-100 text-green-600",
            blue: "bg-blue-100 text-blue-600",
            red: "bg-red-100 text-red-600",
          }[stat.color];

          return (
            <div key={index} className="bg-white rounded-2xl p-6 border border-slate-200">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorClass}`}>
                <Icon size={24} />
              </div>
              <h3 className="text-sm text-slate-600 mb-2">{stat.label}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-900">{stat.value}</span>
                {stat.unit && <span className="text-slate-600">{stat.unit}</span>}
              </div>
              <p className="text-sm text-green-600 mt-2">{stat.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Eng ko'p sotilgan taomlar</h2>
          <div className="space-y-3">
            {[
              { name: "Palov", orders: 342, revenue: "3,420,000" },
              { name: "Kabob", orders: 287, revenue: "2,870,000" },
              { name: "Lavash", orders: 256, revenue: "1,280,000" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <div className="font-semibold text-slate-900">{item.name}</div>
                  <div className="text-sm text-slate-600">{item.orders} buyurtma</div>
                </div>
                <div className="font-bold text-orange-600">{item.revenue} so'm</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Eng band vaqtlar</h2>
          <div className="space-y-3">
            {[
              { time: "12:00 - 13:00", orders: 89, percentage: 100 },
              { time: "18:00 - 19:00", orders: 76, percentage: 85 },
              { time: "19:00 - 20:00", orders: 67, percentage: 75 },
            ].map((slot, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-semibold text-slate-900">{slot.time}</span>
                  <span className="text-slate-600">{slot.orders} buyurtma</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-orange-600 h-2 rounded-full"
                    style={{ width: `${slot.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Yaqinda buyurtmalar</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 font-semibold text-slate-600">Buyurtma</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-600">Mijoz</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-600">Summa</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-600">Holat</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "#1234", customer: "Ali", amount: "450,000", status: "Tayyor" },
                { id: "#1233", customer: "Olim", amount: "320,000", status: "Yetkazilmoqda" },
                { id: "#1232", customer: "Zainab", amount: "180,000", status: "Qabul" },
              ].map((order) => (
                <tr key={order.id} className="border-b border-slate-100">
                  <td className="py-3 px-4 font-semibold text-slate-900">{order.id}</td>
                  <td className="py-3 px-4 text-slate-600">{order.customer}</td>
                  <td className="py-3 px-4 text-slate-900">{order.amount} so'm</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === "Tayyor" ? "bg-green-100 text-green-700" :
                      order.status === "Yetkazilmoqda" ? "bg-blue-100 text-blue-700" :
                      "bg-orange-100 text-orange-700"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
