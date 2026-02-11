import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUESTIONS } from '../data/content';
import { Language, QuestionId } from '../types';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
interface QuizScreenProps {
  onComplete: (answers: Record<QuestionId, string>) => void;
  language: Language;
}
export function QuizScreen({ onComplete, language }: QuizScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<QuestionId, string>>({} as any);
  const [direction, setDirection] = useState(1);
  const currentQuestion = QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const handleAnswer = (value: string) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: value
    };
    setAnswers(newAnswers);
    if (isLastQuestion) {
      onComplete(newAnswers);
    } else {
      setDirection(1);
      setTimeout(() => setCurrentIndex((prev) => prev + 1), 250); // Small delay for visual feedback
    }
  };
  const selectedValue = answers[currentQuestion.id];
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };
  return (
    <div className="flex flex-col h-full py-4">
      <div className="mb-8 space-y-2">
        <div className="flex justify-between text-xs font-bold text-white/40 uppercase tracking-wider">
          <span>
            {language === 'es' ? 'Pregunta' : 'Question'} {currentIndex + 1} /{' '}
            {QUESTIONS.length}
          </span>
          <span>{Math.round(currentIndex / QUESTIONS.length * 100)}%</span>
        </div>
        <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />
      </div>

      <div className="flex-1 relative">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: {
                type: 'spring',
                stiffness: 300,
                damping: 30
              },
              opacity: {
                duration: 0.2
              }
            }}
            className="w-full">

            <h2 className="text-2xl font-bold text-white mb-8 leading-snug min-h-[4rem]">
              {currentQuestion.text[language]}
            </h2>

            <div className="space-y-4">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedValue === option.value;
                return (
                  <Button
                    key={option.value}
                    variant="secondary"
                    fullWidth
                    className={`justify-start text-left h-auto py-4 px-6 transition-all duration-200 ${isSelected ? 'border-gold bg-gold/15 ring-1 ring-gold text-white' : 'border-white/15 bg-white/5 hover:border-gold/50 hover:bg-white/10'}`}
                    onClick={() => handleAnswer(option.value)}>

                    <span
                      className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0 transition-colors ${isSelected ? 'border-gold bg-gold' : 'border-white/30'}`}>

                      {isSelected &&
                      <span className="w-2 h-2 bg-white rounded-full" />
                      }
                    </span>
                    <span className="font-medium text-lg text-white">
                      {option.label[language]}
                    </span>
                  </Button>);

              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>);

}