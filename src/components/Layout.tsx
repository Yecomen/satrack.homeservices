import React from 'react';
import { Language } from '../types';
import { LanguageToggle } from './ui/LanguageToggle';
interface LayoutProps {
  children: React.ReactNode;
  language: Language;
  setLanguage: (lang: Language) => void;
  showLanguageToggle?: boolean;
}
export function Layout({
  children,
  language,
  setLanguage,
  showLanguageToggle = true
}: LayoutProps) {
  return (
    <div className="min-h-screen w-full bg-navy font-sans text-white flex flex-col">
      <header className="w-full max-w-md mx-auto p-4 flex justify-between items-center">
        <div className="font-bold text-xl tracking-tight text-white/90">
          Satrack <span className="text-gold">Home Services</span>
        </div>
        {showLanguageToggle &&
        <LanguageToggle current={language} onChange={setLanguage} />
        }
      </header>

      <main className="flex-1 w-full max-w-md mx-auto p-4 flex flex-col">
        {children}
      </main>

      <footer className="w-full max-w-md mx-auto p-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Satrack Inc.
      </footer>
    </div>);

}