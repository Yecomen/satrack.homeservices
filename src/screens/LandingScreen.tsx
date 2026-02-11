import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GaugeIcon,
  ZapIcon,
  FileDownIcon,
  ChevronRightIcon,
  ClockIcon,
  ShieldCheckIcon } from
'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/Modal';
import { Language } from '../types';
interface LandingScreenProps {
  onStart: () => void;
  language: Language;
}
export function LandingScreen({ onStart, language }: LandingScreenProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const content = {
    es: {
      badge: '100% GRATIS',
      headline: 'Conoce el Score de tu Agenda de Servicios',
      sub: 'Otros cobran miles por una consultoría de operaciones. Nosotros te damos tu diagnóstico en 60 segundos — gratis, anónimo, y con un plan listo para usar mañana.',
      receiveTitle: 'Lo que recibes (sin pagar nada):',
      deliverables: [
      {
        icon: GaugeIcon,
        title: 'Tu Score de Scheduling (1–5)',
        desc: 'Lo que consultores cobran $2,000+ por evaluar'
      },
      {
        icon: ZapIcon,
        title: '2 Quick Wins personalizados',
        desc: 'Acciones que puedes aplicar mañana mismo'
      },
      {
        icon: FileDownIcon,
        title: 'Reporte PDF + Plantilla de Dispatch',
        desc: 'Descarga inmediata, lista para tu equipo'
      }],

      details: [
      {
        icon: ClockIcon,
        text: '60 segundos'
      },
      {
        icon: ShieldCheckIcon,
        text: 'Sin dar tu nombre'
      }],

      cta: 'Conocer mi Score gratis',
      trust: 'Sin ventas. Sin spam. Sin letra pequeña.',
      whyLink: '¿Por qué es gratis?',
      modalTitle: '¿Por qué es gratis?',
      modalBody:
      'Esta herramienta es parte de nuestra investigación de mercado. Recopilamos datos anónimos agregados para entender mejor los desafíos de la industria. No vendemos tu información ni te llamaremos para venderte nada a menos que tú nos contactes. A cambio de tus respuestas, te damos valor real inmediato.'
    },
    en: {
      badge: '100% FREE',
      headline: 'Find Out Your Service Schedule Score',
      sub: 'Others charge thousands for an operations audit. We give you your diagnosis in 60 seconds — free, anonymous, and with a ready-to-use plan for tomorrow.',
      receiveTitle: 'What you get (without paying a dime):',
      deliverables: [
      {
        icon: GaugeIcon,
        title: 'Your Scheduling Score (1–5)',
        desc: 'What consultants charge $2,000+ to evaluate'
      },
      {
        icon: ZapIcon,
        title: '2 Personalized Quick Wins',
        desc: 'Actions you can implement tomorrow'
      },
      {
        icon: FileDownIcon,
        title: 'PDF Report + Dispatch Template',
        desc: 'Instant download, ready for your team'
      }],

      details: [
      {
        icon: ClockIcon,
        text: '60 seconds'
      },
      {
        icon: ShieldCheckIcon,
        text: 'No name required'
      }],

      cta: 'Get my free Score',
      trust: 'No sales. No spam. No fine print.',
      whyLink: 'Why is this free?',
      modalTitle: 'Why is it free?',
      modalBody:
      'This tool is part of our market research. We collect anonymous aggregated data to better understand industry challenges. We do not sell your information nor will we call you to sell anything unless you contact us. In exchange for your answers, we give you real immediate value.'
    }
  };
  const t = content[language];
  return (
    <div className="flex flex-col h-full justify-center py-6">
      {/* Badge + Headline */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6
        }}
        className="text-center space-y-5 mb-8">

        <span className="inline-block bg-gold/20 text-gold text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-gold/30">
          {t.badge}
        </span>
        <h1 className="text-3xl font-bold text-white leading-tight">
          {t.headline}
        </h1>
        <p className="text-base text-white/60 leading-relaxed">{t.sub}</p>
      </motion.div>

      {/* What you receive */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.3,
          duration: 0.6
        }}
        className="mb-8">

        <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
          {t.receiveTitle}
        </p>
        <div className="space-y-3">
          {t.deliverables.map((item, idx) =>
          <motion.div
            key={idx}
            initial={{
              opacity: 0,
              x: -15
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: 0.4 + idx * 0.15
            }}
            className="flex items-start bg-white/5 p-4 rounded-xl border border-white/10">

              <div className="w-10 h-10 rounded-lg bg-gold/15 flex items-center justify-center mr-4 flex-shrink-0">
                <item.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="font-bold text-white text-sm">
                  {item.title}
                </span>
                <p className="text-white/50 text-xs mt-0.5">{item.desc}</p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Quick details */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 0.7,
          duration: 0.5
        }}
        className="flex justify-center gap-6 mb-8">

        {t.details.map((d, idx) =>
        <div key={idx} className="flex items-center text-white/50 text-sm">
            <d.icon className="w-4 h-4 mr-1.5 text-gold/70" />
            <span>{d.text}</span>
          </div>
        )}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.85,
          duration: 0.6
        }}
        className="space-y-4">

        <Button
          onClick={onStart}
          fullWidth
          size="lg"
          className="text-lg shadow-xl shadow-black/30">

          {t.cta} <ChevronRightIcon className="ml-2 w-5 h-5" />
        </Button>

        <p className="text-center text-xs text-white/30 uppercase tracking-wider font-semibold">
          {t.trust}
        </p>

        <div className="text-center pt-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-sm text-gold underline decoration-gold/50 decoration-1 underline-offset-4 hover:text-gold-hover hover:decoration-gold transition-colors">

            {t.whyLink}
          </button>
        </div>
      </motion.div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t.modalTitle}>

        <p className="text-white/70 leading-relaxed">{t.modalBody}</p>
      </Modal>
    </div>);

}