import React from 'react';
import { motion } from 'framer-motion';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  noPadding?: boolean;
}
export function Card({
  children,
  className = '',
  onClick,
  noPadding = false
}: CardProps) {
  return (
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
        duration: 0.4
      }}
      className={`bg-navy-surface rounded-2xl shadow-lg shadow-black/20 overflow-hidden text-white ${noPadding ? '' : 'p-6'} ${className}`}
      onClick={onClick}>

      {children}
    </motion.div>);

}