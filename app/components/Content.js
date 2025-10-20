'use client';

import { useGlobalContext } from '../GlobalContext';

export default function Content() {
  const { language, translations } = useGlobalContext();

  const welcomeMessage = translations[language];

  return (
    <main className="py-20 text-center">
      <h2 className="text-5xl font-light mb-6">
        {welcomeMessage}
      </h2>
      <p className="text-xl max-w-2xl mx-auto opacity-80">
        {language === 'en' 
            ? "This main application content dynamically switches its text based on the global language setting managed by the Context API." 
            : "Konten utama aplikasi ini secara dinamis mengganti teksnya berdasarkan pengaturan bahasa global yang dikelola oleh Context API."}
      </p>
    </main>
  );
}