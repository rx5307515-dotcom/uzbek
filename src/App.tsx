import { useState } from 'react';
import { Home, ShoppingCart, User } from 'lucide-react';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { CartProvider } from './contexts/CartContext';
import { SplashScreen } from './screens/SplashScreen';
import { LanguageSelectScreen } from './screens/LanguageSelectScreen';
import { AuthScreen } from './screens/AuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { useAuth } from './contexts/AuthContext';

type Screen = 'splash' | 'language' | 'auth' | 'home' | 'cart' | 'checkout' | 'tracking' | 'profile';

function AppContent() {
  const { user, isGuest, logout } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [bottomNav, setBottomNav] = useState<'home' | 'cart' | 'profile'>('home');
  const [orderId, setOrderId] = useState('');

  const handleSplashComplete = () => {
    setCurrentScreen('language');
  };

  const handleLanguageSelect = () => {
    setCurrentScreen('auth');
  };

  const handleAuthSuccess = () => {
    setCurrentScreen('home');
  };

  const handleCheckout = () => {
    setCurrentScreen('checkout');
  };

  const handleOrderComplete = () => {
    const newOrderId = Math.random().toString(36).substring(7);
    setOrderId(newOrderId);
    setCurrentScreen('tracking');
  };

  const handleLogout = () => {
    logout();
    setCurrentScreen('auth');
  };

  if (currentScreen === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (currentScreen === 'language') {
    return <LanguageSelectScreen onSelect={handleLanguageSelect} />;
  }

  if (currentScreen === 'auth') {
    return <AuthScreen onAuthSuccess={handleAuthSuccess} />;
  }

  if (currentScreen === 'tracking') {
    return <OrderTrackingScreen orderId={orderId} />;
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <div className="flex-1 overflow-auto max-w-md mx-auto w-full">
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'cart' && <CartScreen onCheckout={handleCheckout} />}
        {currentScreen === 'checkout' && <CheckoutScreen onOrderComplete={handleOrderComplete} />}
        {currentScreen === 'profile' && <ProfileScreen onLogout={handleLogout} />}
      </div>

      <div className="bg-white border-t border-slate-200 flex items-center justify-around p-2 max-w-md mx-auto w-full sticky bottom-0">
        <button
          onClick={() => {
            setCurrentScreen('home');
            setBottomNav('home');
          }}
          className={`flex-1 py-3 flex flex-col items-center gap-1 rounded-xl transition-colors ${
            bottomNav === 'home'
              ? 'bg-orange-50 text-orange-600'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Home size={24} />
          <span className="text-xs font-semibold">Bosh</span>
        </button>

        <button
          onClick={() => {
            setCurrentScreen('cart');
            setBottomNav('cart');
          }}
          className={`flex-1 py-3 flex flex-col items-center gap-1 rounded-xl transition-colors relative ${
            bottomNav === 'cart'
              ? 'bg-orange-50 text-orange-600'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <ShoppingCart size={24} />
          <span className="text-xs font-semibold">Savatcha</span>
        </button>

        <button
          onClick={() => {
            setCurrentScreen('profile');
            setBottomNav('profile');
          }}
          className={`flex-1 py-3 flex flex-col items-center gap-1 rounded-xl transition-colors ${
            bottomNav === 'profile'
              ? 'bg-orange-50 text-orange-600'
              : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <User size={24} />
          <span className="text-xs font-semibold">Profil</span>
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
