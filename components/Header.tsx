
import React from 'react';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'am' : 'en');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className={`text-2xl font-extrabold tracking-tighter ${isScrolled ? 'text-orange-600' : 'text-white'}`}>
          YEGNA <span className="font-light">PAY</span>
        </div>

        <nav className="hidden md:flex space-x-8 items-center">
          <a href="#" className={`text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-orange-600' : 'text-white/80 hover:text-white'}`}>{t('header.personal')}</a>
          <a href="#" className={`text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-orange-600' : 'text-white/80 hover:text-white'}`}>{t('header.business')}</a>
          <a href="#" className={`text-sm font-medium transition-colors ${isScrolled ? 'text-gray-700 hover:text-orange-600' : 'text-white/80 hover:text-white'}`}>{t('header.developer')}</a>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className={`text-xs font-bold px-2 py-1 rounded border transition-all ${isScrolled
                  ? 'border-orange-600 text-orange-600 hover:bg-orange-50'
                  : 'border-white text-white hover:bg-white/10'
                }`}
            >
              {i18n.language === 'en' ? 'AM' : 'EN'}
            </button>
            <a href="#" className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${isScrolled
                ? 'bg-orange-600 text-white hover:bg-orange-700'
                : 'bg-white text-orange-600 hover:bg-orange-50'
              }`}>
              {t('header.getApp')}
            </a>
          </div>
        </nav>

        <button className="md:hidden" onClick={toggleLanguage}>
          <span className={`text-xs font-bold ${isScrolled ? 'text-orange-600' : 'text-white'}`}>
            {i18n.language === 'en' ? 'AM' : 'EN'}
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;
