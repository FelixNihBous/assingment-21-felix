'use client';

import { useGlobalContext } from '../GlobalContext';

export default function Footer() {
  const { theme, language } = useGlobalContext();

  return (
    <footer className="fixed bottom-0 left-0 w-full p-4 text-center text-sm border-t border-gray-300 dark:border-gray-700 backdrop-blur-sm">
      <p className="font-mono tracking-wider">
        **STATUS:** Current Theme: <span className="font-bold p-1 rounded-sm">{theme.toUpperCase()}</span> | Current Language: <span className="font-bold p-1 rounded-sm">{language.toUpperCase()}</span>
      </p>
    </footer>
  );
}