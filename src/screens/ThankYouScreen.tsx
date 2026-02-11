import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, MailIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Language } from '../types';
interface ThankYouScreenProps {
  hasAudit: boolean;
  language: Language;
}
export function ThankYouScreen({ hasAudit, language }: ThankYouScreenProps) {
  const t = {
    es: {
      title: '¡Todo listo!',
      auditMsg:
      'Hemos recibido tu evidencia. Un experto la revisará y te contactará en 24 horas con tu auditoría personalizada.',
      noAuditMsg:
      'Tu reporte y plantilla han sido generados. ¡Esperamos que te sirvan para optimizar tu operación!',
      checkEmail:
      'Revisa tu correo (o carpeta de spam) si no ves la descarga inmediata.',
      btn: 'Volver al inicio'
    },
    en: {
      title: 'All set!',
      auditMsg:
      'We received your evidence. An expert will review it and contact you within 24 hours with your personalized audit.',
      noAuditMsg:
      'Your report and template have been generated. We hope they help optimize your operation!',
      checkEmail:
      "Check your email (or spam folder) if you don't see the download immediately.",
      btn: 'Back to start'
    }
  }[language];
  return (
    <div className="flex flex-col h-full items-center justify-center text-center py-10">
      <motion.div
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          type: 'spring',
          stiffness: 200,
          damping: 15
        }}
        className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mb-6">

        <CheckCircleIcon className="w-10 h-10 text-gold" />
      </motion.div>

      <motion.h1
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.2
        }}
        className="text-3xl font-bold text-white mb-4">

        {t.title}
      </motion.h1>

      <motion.p
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.4
        }}
        className="text-lg text-white/70 mb-8 max-w-xs">

        {hasAudit ? t.auditMsg : t.noAuditMsg}
      </motion.p>

      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.6
        }}
        className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start text-left mb-10 max-w-xs">

        <MailIcon className="w-5 h-5 text-gold mr-3 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-white/80">{t.checkEmail}</p>
      </motion.div>

      <Button variant="secondary" onClick={() => window.location.reload()}>
        {t.btn}
      </Button>
    </div>);

}