import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'uz' | 'ru' | 'en';

interface Translations {
  [key: string]: {
    uz: string;
    ru: string;
    en: string;
  };
}

const translations: Translations = {
  selectLanguage: {
    uz: 'Tilni tanlang',
    ru: 'Выберите язык',
    en: 'Select Language',
  },
  uzbek: {
    uz: 'Oʻzbek',
    ru: 'Узбекский',
    en: 'Uzbek',
  },
  russian: {
    uz: 'Ruscha',
    ru: 'Русский',
    en: 'Russian',
  },
  english: {
    uz: 'Inglizcha',
    ru: 'Английский',
    en: 'English',
  },
  continueButton: {
    uz: 'Davom etish',
    ru: 'Продолжить',
    en: 'Continue',
  },
  phoneLogin: {
    uz: 'Telefon raqami bilan kirish',
    ru: 'Вход по номеру телефона',
    en: 'Login with Phone',
  },
  enterPhone: {
    uz: 'Telefon raqamini kiriting',
    ru: 'Введите номер телефона',
    en: 'Enter phone number',
  },
  guestMode: {
    uz: 'Mehmon sifatida davom etish',
    ru: 'Продолжить как гость',
    en: 'Continue as Guest',
  },
  home: {
    uz: 'Bosh sahifa',
    ru: 'Главная',
    en: 'Home',
  },
  menu: {
    uz: 'Menyu',
    ru: 'Меню',
    en: 'Menu',
  },
  cart: {
    uz: 'Savatcha',
    ru: 'Корзина',
    en: 'Cart',
  },
  profile: {
    uz: 'Profil',
    ru: 'Профиль',
    en: 'Profile',
  },
  recommended: {
    uz: 'Siz uchun tavsiya',
    ru: 'Рекомендуется для вас',
    en: 'Recommended for You',
  },
  topSelling: {
    uz: 'Eng ko\'p buyurtma qilingan',
    ru: 'Бестселлеры',
    en: 'Top Selling',
  },
  addToCart: {
    uz: 'Savatchaga qo\'shish',
    ru: 'Добавить в корзину',
    en: 'Add to Cart',
  },
  price: {
    uz: 'Narx',
    ru: 'Цена',
    en: 'Price',
  },
  calories: {
    uz: 'Kaloriya',
    ru: 'Калории',
    en: 'Calories',
  },
  delivery: {
    uz: 'Yetkazib berish',
    ru: 'Доставка',
    en: 'Delivery',
  },
  pickup: {
    uz: 'Olib ketish',
    ru: 'Самовывоз',
    en: 'Pickup',
  },
  checkout: {
    uz: 'Buyurtmani rasmiylashtirish',
    ru: 'Оформить заказ',
    en: 'Checkout',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('uz');

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
