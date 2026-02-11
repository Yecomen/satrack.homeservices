import React from 'react';
import { motion } from 'framer-motion';
interface ProgressBarProps {
  current: number;
  total: number;
}
export function ProgressBar({ current, total }: ProgressBarProps) {
  const progress = Math.min(100, current / total * 100);
  return (
    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-gold"
        initial={{
          width: 0
        }}
        animate={{
          width: `${progress}%`
        }}
        transition={{
          duration: 0.5,
          ease: 'easeInOut'
        }} />

    </div>);

}