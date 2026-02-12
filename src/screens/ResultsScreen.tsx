import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DownloadIcon, CheckCircleIcon, UploadIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Language, QuizResult } from '../types';
import { PROFILES } from '../data/content';
import confetti from 'canvas-confetti';
interface ResultsScreenProps {
  result: QuizResult;
  language: Language;
  onDownload: () => void;
  onAuditClick: () => void;
}
export function ResultsScreen({
  result,
  language,
  onDownload,
  onAuditClick
}: ResultsScreenProps) {
  const [scoreRevealed, setScoreRevealed] = useState(false);
  const profileData = PROFILES[result.profile];
  useEffect(() => {
    // Trigger confetti on mount
    const timer = setTimeout(() => {
      setScoreRevealed(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: {
          y: 0.6
        },
        colors: ['#c9a227', '#141852', '#ffffff']
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  const t = {
    es: {
      scoreTitle: 'Tu Scheduling Health Score',
      profileTitle: 'Tu Perfil Operativo',
      quickWins: 'Tus 2 Quick Wins para mañana',
      download: 'Descargar Reporte + Plantilla',
      auditTitle: '¿Quieres una auditoría gratis?',
      auditSub:
      'Sube una foto anónima de tu agenda y te decimos cómo optimizarla.',
      auditBtn: 'Subir evidencia (Opcional)'
    },
    en: {
      scoreTitle: 'Your Scheduling Health Score',
      profileTitle: 'Your Operating Profile',
      quickWins: 'Your 2 Quick Wins for Tomorrow',
      download: 'Download Report + Template',
      auditTitle: 'Want a free audit?',
      auditSub:
      "Upload an anonymous photo of your schedule and we'll tell you how to optimize it.",
      auditBtn: 'Upload evidence (Optional)'
    }
  }[language];
  // Score color logic - brighter for dark mode
  const getScoreColor = (s: number) => {
    if (s >= 4) return 'text-green-400';
    if (s >= 2.5) return 'text-gold';
    return 'text-red-400';
  };
  return (
    <div className="flex flex-col space-y-6 pb-8">
      {/* Score Card */}
      <Card className="text-center py-8 relative overflow-hidden bg-navy-surface border border-white/5">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-navy to-gold" />
        <h2 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-4">
          {t.scoreTitle}
        </h2>

        <div className="flex items-center justify-center mb-4">
          <motion.div
            initial={{
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              scale: scoreRevealed ? 1 : 0.5,
              opacity: 1
            }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 15
            }}
            className={`text-6xl font-black ${getScoreColor(result.score)}`}>

            {result.score}
          </motion.div>
          <span className="text-2xl text-white/40 font-medium ml-2">/ 5.0</span>
        </div>

        <div className="w-full max-w-xs mx-auto bg-white/10 rounded-full h-3 mb-2">
          <motion.div
            className={`h-full rounded-full ${result.score >= 4 ? 'bg-green-500' : result.score >= 2.5 ? 'bg-gold' : 'bg-red-500'}`}
            initial={{
              width: 0
            }}
            animate={{
              width: `${result.score / 5 * 100}%`
            }}
            transition={{
              delay: 0.5,
              duration: 1
            }} />

        </div>
      </Card>

      {/* Profile Card */}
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
          delay: 0.8
        }}>

        <Card className="border-l-4 border-gold bg-navy-surface border-t border-r border-b border-white/5">
          <h3 className="text-sm font-bold text-white/50 uppercase tracking-wider mb-2">
            {t.profileTitle}
          </h3>
          <h2 className="text-2xl font-bold text-white mb-3">
            {profileData.title[language]}
          </h2>
          <p className="text-white/70 leading-relaxed">
            {profileData.description[language]}
          </p>
        </Card>
      </motion.div>

      {/* Quick Wins */}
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
          delay: 1.1
        }}>

        <h3 className="text-lg font-bold text-white mb-4 flex items-center">
          <span className="bg-gold/20 text-gold p-1 rounded mr-2">⚡</span>
          {t.quickWins}
        </h3>
        <div className="space-y-3">
          {result.quickWins[language].map((win, idx) =>
          <motion.div
            key={idx}
            initial={{
              opacity: 0,
              x: -20
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              delay: 1.3 + idx * 0.2
            }}
            className="bg-white/5 p-4 rounded-xl shadow-sm border border-white/10 flex items-start">

              <CheckCircleIcon className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-white font-medium">{win}</span>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.8
        }}
        className="pt-4 space-y-4">

        <Button
          onClick={onDownload}
          fullWidth
          variant="primary"
          className="shadow-xl shadow-black/20">

          <DownloadIcon className="mr-2 w-5 h-5" /> {t.download}
        </Button>

        <div className="bg-white/5 rounded-2xl p-6 text-center space-y-3 border border-white/5">
          <h4 className="font-bold text-white">{t.auditTitle}</h4>
          <p className="text-sm text-white/60">{t.auditSub}</p>
          <Button
            onClick={onAuditClick}
            variant="secondary"
            size="md"
            fullWidth>

            <UploadIcon className="mr-2 w-4 h-4" /> {t.auditBtn}
          </Button>
        </div>
      </motion.div>
    </div>);

}