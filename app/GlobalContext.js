'use client';

import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(undefined);
const LanguageContext = createContext(undefined);


export function GlobalProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const [language, setLanguage] = useState('en');
    const toggleLanguage = () => {
        setLanguage(prevLang => (prevLang === 'en' ? 'id' : 'en'));
    };
    
    const translations = {
        en: "Welcome to My App",
        id: "Selamat Datang di Aplikasi Saya",
    };
    
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <LanguageContext.Provider value={{ language, toggleLanguage, translations }}>
                {children}
            </LanguageContext.Provider>
        </ThemeContext.Provider>
    );
}

export function useGlobalContext() {
    const themeContext = useContext(ThemeContext);
    const languageContext = useContext(LanguageContext);

    if (themeContext === undefined || languageContext === undefined) {
        throw new Error('useGlobalContext must be used within a GlobalProvider');
    }

    return {
        ...themeContext,
        ...languageContext,
    };
}