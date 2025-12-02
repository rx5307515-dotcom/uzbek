import { useLanguage } from '../contexts/LanguageContext';

interface LanguageSelectScreenProps {
  onSelect: () => void;
}

export function LanguageSelectScreen({ onSelect }: LanguageSelectScreenProps) {
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: 'uz', label: t('uzbek') },
    { code: 'ru', label: t('russian') },
    { code: 'en', label: t('english') },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-12 text-slate-900">
          {t('selectLanguage')}
        </h1>

        <div className="space-y-4 mb-8">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code as 'uz' | 'ru' | 'en')}
              className={`w-full py-4 px-6 rounded-2xl font-semibold text-lg transition-all ${
                language === lang.code
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-white text-slate-900 border-2 border-slate-200 hover:border-orange-600'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>

        <button
          onClick={onSelect}
          className="w-full py-4 px-6 rounded-2xl font-semibold text-lg bg-gradient-to-r from-orange-600 to-red-600 text-white hover:shadow-lg transition-all"
        >
          {t('continueButton')}
        </button>
      </div>
    </div>
  );
}
