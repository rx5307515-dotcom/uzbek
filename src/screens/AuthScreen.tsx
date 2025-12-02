import { useState } from 'react';
import { Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface AuthScreenProps {
  onAuthSuccess: () => void;
}

export function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const { t } = useLanguage();
  const { login, loginAsGuest, isLoading } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState('');

  const handlePhoneSubmit = async () => {
    if (phoneNumber.length < 9) return;
    try {
      await login(phoneNumber);
      setShowOTP(true);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    onAuthSuccess();
  };

  if (showOTP) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <button
            onClick={() => setShowOTP(false)}
            className="text-orange-600 font-semibold mb-8"
          >
            ← Orqaga
          </button>

          <h1 className="text-3xl font-bold mb-2 text-slate-900">OTP kodi</h1>
          <p className="text-slate-600 mb-8">{phoneNumber} raqamiga kod yuborildi</p>

          <input
            type="text"
            placeholder="6 xonali kod"
            value={otp}
            onChange={(e) => setOtp(e.target.value.slice(0, 6))}
            maxLength={6}
            className="w-full py-4 px-6 border-2 border-slate-300 rounded-2xl text-center text-2xl font-bold mb-8 focus:outline-none focus:border-orange-600"
          />

          <button
            onClick={() => {
              if (otp.length === 6) {
                onAuthSuccess();
              }
            }}
            className="w-full py-4 px-6 rounded-2xl font-semibold text-lg bg-orange-600 text-white hover:shadow-lg transition-all disabled:opacity-50"
            disabled={otp.length !== 6 || isLoading}
          >
            {isLoading ? 'Tekshirilmoqda...' : 'Tasdiqlash'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold mb-8 text-slate-900">{t('phoneLogin')}</h1>

        <div className="bg-white rounded-2xl p-6 mb-6 border-2 border-slate-200">
          <label className="block text-slate-700 font-semibold mb-3">
            {t('enterPhone')}
          </label>
          <div className="flex items-center">
            <Phone size={24} className="text-orange-600 mr-3" />
            <input
              type="tel"
              placeholder="+998 (XX) XXX-XX-XX"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              className="flex-1 py-3 px-4 focus:outline-none text-lg"
            />
          </div>
        </div>

        <button
          onClick={handlePhoneSubmit}
          disabled={isLoading || phoneNumber.length < 9}
          className="w-full py-4 px-6 rounded-2xl font-semibold text-lg bg-orange-600 text-white hover:shadow-lg transition-all disabled:opacity-50 mb-4"
        >
          {isLoading ? 'Iltimos kutib turing...' : 'OTP yuborish'}
        </button>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-slate-100 text-slate-600">yoki</span>
          </div>
        </div>

        <button
          onClick={handleGuestLogin}
          className="w-full py-4 px-6 rounded-2xl font-semibold text-lg border-2 border-orange-600 text-orange-600 hover:bg-orange-50 transition-all"
        >
          {t('guestMode')}
        </button>
      </div>
    </div>
  );
}
