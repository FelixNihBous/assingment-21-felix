'use client';

import { useGlobalContext } from './GlobalContext';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';

export default function Home() {
  const { theme } = useGlobalContext();
  
  const dynamicClasses = `
    min-h-screen p-5 
    transition-colors duration-500
    ${theme === 'light' ? 'bg-white text-black' : 'bg-black text-white'}
  `;

  return (
    <div className={dynamicClasses}>
      <div className="max-w-4xl mx-auto">
        <Header />
        <Content />
      </div>
      <Footer />
    </div>
  );
}