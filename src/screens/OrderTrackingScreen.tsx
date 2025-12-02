import { MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface OrderTrackingScreenProps {
  orderId: string;
}

export function OrderTrackingScreen({ orderId }: OrderTrackingScreenProps) {
  const { t } = useLanguage();
  const currentStep = 2;

  const steps = [
    { label: 'Qabul qilindi', icon: CheckCircle2 },
    { label: "Oshxonada tayyorlanmoqda", icon: Clock },
    { label: 'Tayyor bo\'ldi', icon: CheckCircle2 },
    { label: 'Kurerga berildi', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-white border-b border-slate-200 p-4">
        <h1 className="text-2xl font-bold text-slate-900">Buyurtma #{orderId.slice(0, 8)}</h1>
        <p className="text-slate-600">Buyurtmaning holati</p>
      </div>

      <div className="flex-1 overflow-auto p-4 max-w-md mx-auto w-full">
        <div className="bg-white rounded-2xl p-6 mb-6">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? 'bg-green-100 text-green-600'
                          : isCurrent
                          ? 'bg-orange-100 text-orange-600 animate-pulse'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <Icon size={24} />
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-1 h-12 my-2 ${
                          isCompleted ? 'bg-green-200' : 'bg-slate-200'
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex-1 pt-1">
                    <div className={`font-semibold ${
                      isCompleted || isCurrent
                        ? 'text-slate-900'
                        : 'text-slate-500'
                    }`}>
                      {step.label}
                    </div>
                    {isCurrent && (
                      <div className="text-sm text-orange-600 mt-1">
                        Hozir shu {index + 1}-bosqichda
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 space-y-4">
          <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
            <MapPin size={24} className="text-orange-600" />
            <div>
              <div className="text-sm text-slate-600">Yetkazib berish manzili</div>
              <div className="font-semibold text-slate-900">Farg'ona, Fergona ko'chasi 123</div>
            </div>
          </div>

          <div className="flex items-center gap-4 pb-4 border-b border-slate-200">
            <Clock size={24} className="text-orange-600" />
            <div>
              <div className="text-sm text-slate-600">Taxminiy vaqt</div>
              <div className="font-semibold text-slate-900">15 daqiqa</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Phone size={24} className="text-orange-600" />
            <div>
              <div className="text-sm text-slate-600">Kurer</div>
              <div className="font-semibold text-slate-900">+998 (90) 123-45-67</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-slate-200 p-4 max-w-md mx-auto w-full">
        <button className="w-full py-4 rounded-2xl font-semibold text-lg border-2 border-orange-600 text-orange-600 hover:bg-orange-50 transition-all">
          Kurer bilan bog'lanish
        </button>
      </div>
    </div>
  );
}
