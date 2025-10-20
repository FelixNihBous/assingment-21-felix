'use client';

import { useGlobalContext } from '../GlobalContext';

export default function Header() {
  const { toggleTheme, toggleLanguage, language } = useGlobalContext();
  
  const buttonClasses = "py-2 px-4 rounded-full font-semibold transition-all duration-300 shadow-md hover:scale-[1.03]";
  
  const themeButtonClass = language === 'en' ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-teal-600 text-white hover:bg-teal-700";

  return (
    <header className="py-6 mb-8 flex justify-between items-center border-b border-gray-300 dark:border-gray-700">
      <h1 className="text-3xl font-extrabold tracking-tight">
        Context App
      </h1>
      <div className="space-x-4">
        <button 
          onClick={toggleTheme} 
          className={`
            ${buttonClasses} 
            ${language === 'en' ? "bg-gray-300 text-gray-800 dark:bg-gray-700 dark:text-gray-100" : "bg-yellow-300 text-yellow-900 dark:bg-yellow-500 dark:text-gray-900"}
          `}
        >
          {language === 'dark' ? '🔆 Light Mode' : '⚫ Dark Mode'}
        </button>
        <button 
          onClick={toggleLanguage}
          className={`${buttonClasses} ${themeButtonClass}`}
        >
          Language: {language === 'en' ? 'Bahasa Indonesia' : 'English'}
        </button>
      </div>
    </header>
  );
}