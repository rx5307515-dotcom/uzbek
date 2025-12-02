import { User, LogOut, Star, MapPin, History } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface ProfileScreenProps {
  onLogout: () => void;
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            <User size={32} className="text-orange-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{user?.full_name || 'Mehmon'}</h2>
            <p className="text-orange-100">{user?.phone_number || 'Shaxsiy ma\'lumotlar'}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white bg-opacity-20 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">{user?.loyalty_points || 0}</div>
            <div className="text-sm text-orange-100">Ball</div>
          </div>
          <div className="bg-white bg-opacity-20 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">{user?.loyalty_level || 'Bronze'}</div>
            <div className="text-sm text-orange-100">Level</div>
          </div>
          <div className="bg-white bg-opacity-20 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">⭐</div>
            <div className="text-sm text-orange-100">VIP</div>
          </div>
        </div>
      </div>

      <div className="p-4 max-w-md mx-auto">
        <div className="space-y-3">
          <button className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
            <History size={24} className="text-orange-600" />
            <div className="text-left">
              <div className="font-semibold text-slate-900">Buyurtmalar tarixi</div>
              <div className="text-sm text-slate-600">O'tgan buyurtmalar</div>
            </div>
          </button>

          <button className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
            <Star size={24} className="text-orange-600" />
            <div className="text-left">
              <div className="font-semibold text-slate-900">Sevimli taomlar</div>
              <div className="text-sm text-slate-600">Saqlangan taomlar</div>
            </div>
          </button>

          <button className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
            <MapPin size={24} className="text-orange-600" />
            <div className="text-left">
              <div className="font-semibold text-slate-900">Manzillar</div>
              <div className="text-sm text-slate-600">Saqlangan manzillar</div>
            </div>
          </button>

          <div className="border-t border-slate-200 mt-6 pt-4">
            <button
              onClick={() => {
                onLogout();
              }}
              className="w-full bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex items-center gap-4 hover:bg-red-100 transition-colors text-red-600 font-semibold"
            >
              <LogOut size={24} />
              Chiqish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
