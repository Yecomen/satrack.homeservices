import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen &&
      <>
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40" />

          <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 20
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">

            <div className="bg-navy-surface rounded-2xl shadow-2xl shadow-black/50 w-full max-w-md pointer-events-auto overflow-hidden max-h-[90vh] flex flex-col border border-white/10">
              <div className="p-4 border-b border-white/10 flex justify-between items-center">
                <h3 className="font-bold text-lg text-white">{title}</h3>
                <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors">

                  <XIcon className="w-5 h-5 text-white/60" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto text-white/80">
                {children}
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}