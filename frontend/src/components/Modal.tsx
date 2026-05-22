import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
}

export const Modal = ({ children, description, isOpen, onClose, title }: ModalProps) => (
  <AnimatePresence>
    {isOpen ? (
      <motion.div
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 grid place-items-center bg-[#3f3038]/35 px-4 py-8 backdrop-blur-sm"
        initial={{ opacity: 0 }}
      >
        <motion.div
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/75 bg-white/85 p-5 shadow-[0_30px_90px_rgba(81,55,70,0.28)] backdrop-blur-2xl"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[#3f3038]">{title}</h2>
              {description ? <p className="mt-1 text-sm text-[#8f7c84]">{description}</p> : null}
            </div>
            <Button aria-label="Закрыть окно" icon={<X size={17} />} onClick={onClose} variant="ghost">
              Закрыть
            </Button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);
