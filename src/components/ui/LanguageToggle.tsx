import React from 'react';
import { Language } from '../../types';
interface LanguageToggleProps {
  current: Language;
  onChange: (lang: Language) => void;
}
export function LanguageToggle({ current, onChange }: LanguageToggleProps) {
  return (
    <div className="flex items-center bg-white/10 rounded-full p-1">
      <button
        onClick={() => onChange('es')}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${current === 'es' ? 'bg-gold text-white shadow-sm' : 'text-white/50 hover:text-white/80'}`}>

        ES
      </button>
      <button
        onClick={() => onChange('en')}
        className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${current === 'en' ? 'bg-gold text-white shadow-sm' : 'text-white/50 hover:text-white/80'}`}>

        EN
      </button>
    </div>);

}