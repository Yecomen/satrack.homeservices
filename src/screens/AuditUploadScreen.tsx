import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  UploadIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  Loader2Icon } from
'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Language } from '../types';

interface AuditUploadScreenProps {
  onSubmit: (data: any) => void;
  onBack: () => void;
  language: Language;
}

export function AuditUploadScreen({ onSubmit, onBack, language }: AuditUploadScreenProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [hideNames, setHideNames] = useState(false);
  const [contact, setContact] = useState('');
  const [trade, setTrade] = useState('');
  const [size, setSize] = useState('');
  const [loading, setLoading] = useState(false);

  const t = {
    es: {
      title: 'Auditoría VIP (gratis por ser cliente Satrack)',
      subtitle:
        'Con una sola captura anónima de tu agenda, te enviamos 3 ajustes para capturar más trabajos y reducir pérdidas.',
      upload: 'Sube una captura de tu agenda',
      placeholder: '📸 Foto de calendario, pizarra o app (puede ser del teléfono)',
      hideNames: 'Confirmo que oculté nombres/direcciones de clientes',
      contactLabel: '¿A dónde te enviamos el feedback?',
      tradeLabel: 'Rubro',
      sizeLabel: 'Tamaño del equipo',
      submitBtn: 'Enviar y recibir mi auditoría',
      backBtn: 'Volver',
      footer:
        'Privacidad primero: analizamos patrones y bloques de tiempo. No vendemos tu información.'
    },
    en: {
      title: 'Free Schedule Audit',
      subtitle:
        'Upload 1 anonymous schedule screenshot. We’ll send back 3 specific improvements.',
      upload: 'Upload your schedule screenshot',
      placeholder: '📸 Screenshot of calendar / whiteboard / app',
      hideNames: 'Customer names are hidden — I checked',
      contactLabel: 'Where should we send the audit?',
      tradeLabel: 'Trade',
      sizeLabel: 'Team size',
      submitBtn: 'Send it — I want my audit',
      backBtn: 'Back',
      footer:
        'We analyze patterns, not people. No selling. Promise.'
    }
  }[language];

  const handlePick = () => fileRef.current?.click();

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    onSubmit({ file, hideNames, contact, trade, size });
  };

  const canSubmit = !!file && hideNames && contact && trade && size && !loading;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-4 pb-8"
    >
      <button
        onClick={onBack}
        className="flex items-center text-white/50 hover:text-white/80 text-sm font-semibold"
      >
        <ArrowLeftIcon className="w-4 h-4 mr-1.5" />
        {t.backBtn}
      </button>

      <Card className="bg-navy-surface border border-white/5">
        <div className="p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white">{t.title}</h2>
            <p className="text-sm text-white/60 leading-relaxed">{t.subtitle}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-white/40 uppercase tracking-wider">
              {t.upload}
            </p>

            <div
              className="border border-white/10 rounded-2xl p-5 bg-white/5 cursor-pointer hover:bg-white/7 transition"
              onClick={handlePick}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
                  <UploadIcon className="w-5 h-5 text-gold" />
                </div>

                <div className="flex-1">
                  <div className="text-white font-semibold text-sm">
                    {file ? file.name : t.placeholder}
                  </div>
                  <div className="text-white/50 text-xs mt-0.5">
                    {language === 'es' ? 'PNG, JPG o PDF' : 'PNG, JPG or PDF'}
                  </div>
                </div>

                {file ? <CheckCircleIcon className="w-5 h-5 text-green-400" /> : null}
              </div>

              <input
                ref={fileRef}
                type="file"
                className="hidden"
                accept="image/*,.pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </div>

            <label className="flex items-start gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl cursor-pointer">
              <input
                type="checkbox"
                className="mt-1"
                checked={hideNames}
                onChange={(e) => setHideNames(e.target.checked)}
              />
              <div className="text-sm text-white/70">{t.hideNames}</div>
            </label>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="text-xs font-bold text-white/40 uppercase tracking-wider">
                  {t.contactLabel}
                </label>
                <input
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={language === 'es' ? 'Email o teléfono' : 'Email or phone'}
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-gold/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-white/40 uppercase tracking-wider">
                    {t.tradeLabel}
                  </label>
                  <select
                    value={trade}
                    onChange={(e) => setTrade(e.target.value)}
                    className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold/50"
                  >
                    <option value="">{language === 'es' ? 'Selecciona...' : 'Select...'}</option>
                    <option value="HVAC">HVAC</option>
                    <option value="Plumbing">{language === 'es' ? 'Plomería' : 'Plumbing'}</option>
                    <option value="Cleaning">{language === 'es' ? 'Limpieza' : 'Cleaning'}</option>
                    <option value="Electrical">{language === 'es' ? 'Eléctrico' : 'Electrical'}</option>
                    <option value="Landscaping">{language === 'es' ? 'Jardinería' : 'Landscaping'}</option>
                    <option value="Other">{language === 'es' ? 'Otro' : 'Other'}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-white/40 uppercase tracking-wider">
                    {t.sizeLabel}
                  </label>
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-gold/50"
                  >
                    <option value="">{language === 'es' ? 'Selecciona...' : 'Select...'}</option>
                    <option value="1-2">1–2</option>
                    <option value="3-10">3–10</option>
                    <option value="10+">10+</option>
                  </select>
                </div>
              </div>
            </div>

            <Button
              onClick={handleSubmit}
              fullWidth
              variant="primary"
              disabled={!canSubmit}
              className="shadow-xl shadow-black/20"
            >
              {loading ? (
                <>
                  <Loader2Icon className="w-4 h-4 mr-2 animate-spin" />
                  {language === 'es' ? 'Enviando...' : 'Sending...'}
                </>
              ) : (
                <>
                  <ShieldCheckIcon className="w-4 h-4 mr-2" />
                  {t.submitBtn}
                </>
              )}
            </Button>

            <p className="text-center text-xs text-white/30 leading-relaxed pt-2">
              {t.footer}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
