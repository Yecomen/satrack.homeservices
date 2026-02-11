import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloudIcon, LockIcon, ArrowLeftIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Language, AuditData } from '../types';
interface AuditUploadScreenProps {
  onSubmit: (data: AuditData) => void;
  onBack: () => void;
  language: Language;
}
export function AuditUploadScreen({
  onSubmit,
  onBack,
  language
}: AuditUploadScreenProps) {
  const [file, setFile] = useState<File | null>(null);
  const [hideNames, setHideNames] = useState(true);
  const [contact, setContact] = useState('');
  const [trade, setTrade] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate upload delay
    setTimeout(() => {
      onSubmit({
        file,
        hideNames,
        contact,
        trade,
        teamSize
      });
    }, 1500);
  };
  const t = {
    es: {
      title: 'Auditoría Gratuita',
      subtitle: 'Sube una foto de tu agenda actual (papel, excel, software).',
      fileLabel: 'Sube tu archivo (Imagen o PDF)',
      browse: 'Elegir archivo',
      hideNames: 'Ocultar nombres de clientes (Privacidad)',
      contactLabel: 'Email o Teléfono (para enviarte el análisis)',
      tradeLabel: 'Industria (Ej: HVAC, Plomería)',
      sizeLabel: 'Tamaño del equipo',
      submit: 'Enviar para Auditoría',
      back: 'Volver',
      secure: 'Tus datos están encriptados y seguros.'
    },
    en: {
      title: 'Free Audit',
      subtitle:
      'Upload a photo of your current schedule (paper, excel, software).',
      fileLabel: 'Upload your file (Image or PDF)',
      browse: 'Choose file',
      hideNames: 'Hide customer names (Privacy)',
      contactLabel: 'Email or Phone (to send analysis)',
      tradeLabel: 'Trade (e.g., HVAC, Plumbing)',
      sizeLabel: 'Team Size',
      submit: 'Submit for Audit',
      back: 'Back',
      secure: 'Your data is encrypted and secure.'
    }
  }[language];
  const inputClasses =
  'w-full px-4 py-3 rounded-lg border border-white/15 bg-white/5 text-white placeholder-white/30 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all';
  return (
    <div className="flex flex-col h-full">
      <button
        onClick={onBack}
        className="flex items-center text-white/60 hover:text-white mb-4 font-medium transition-colors">

        <ArrowLeftIcon className="w-4 h-4 mr-1" /> {t.back}
      </button>

      <motion.div
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}>

        <h1 className="text-2xl font-bold text-white mb-2">{t.title}</h1>
        <p className="text-white/70 mb-6">{t.subtitle}</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* File Upload Area */}
          <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-gold transition-colors bg-white/5">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/*,.pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)} />

            <label
              htmlFor="file-upload"
              className="cursor-pointer flex flex-col items-center">

              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3 text-white">
                <UploadCloudIcon className="w-6 h-6" />
              </div>
              <span className="font-medium text-white mb-1">
                {file ? file.name : t.browse}
              </span>
              <span className="text-xs text-white/40">
                JPG, PNG, PDF (Max 5MB)
              </span>
            </label>
          </div>

          <Card className="space-y-4 bg-navy-surface border border-white/5">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="hide-names"
                checked={hideNames}
                onChange={(e) => setHideNames(e.target.checked)}
                className="w-5 h-5 text-gold rounded border-white/30 bg-white/10 focus:ring-gold accent-gold" />

              <label
                htmlFor="hide-names"
                className="ml-3 text-sm font-medium text-white">

                {t.hideNames}
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-1">
                {t.tradeLabel}
              </label>
              <input
                type="text"
                required
                className={inputClasses}
                value={trade}
                onChange={(e) => setTrade(e.target.value)} />

            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-1">
                {t.sizeLabel}
              </label>
              <select
                className={inputClasses}
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                required>

                <option value="" className="bg-navy text-white">
                  Select...
                </option>
                <option value="1-2" className="bg-navy text-white">
                  1-2
                </option>
                <option value="3-5" className="bg-navy text-white">
                  3-5
                </option>
                <option value="6-10" className="bg-navy text-white">
                  6-10
                </option>
                <option value="11+" className="bg-navy text-white">
                  11+
                </option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/70 mb-1">
                {t.contactLabel}
              </label>
              <input
                type="text"
                required
                className={inputClasses}
                value={contact}
                onChange={(e) => setContact(e.target.value)} />

            </div>
          </Card>

          <div className="flex items-center justify-center text-xs text-white/40 mb-2">
            <LockIcon className="w-3 h-3 mr-1" /> {t.secure}
          </div>

          <Button
            type="submit"
            fullWidth
            disabled={!file || !contact || !trade}
            isLoading={isSubmitting}>

            {t.submit}
          </Button>
        </form>
      </motion.div>
    </div>);

}