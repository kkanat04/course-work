import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import type { ToastMessage } from '../types';

interface ToastViewportProps {
  onDismiss: (id: number) => void;
  toasts: ToastMessage[];
}

const toastClasses = {
  success: 'border-[#b9dcc7] bg-[#f0fff5]/95 text-[#305c3d]',
  error: 'border-[#f1b6b6] bg-[#fff2f2]/95 text-[#934048]',
  info: 'border-[#dccdf7] bg-[#f7f2ff]/95 text-[#654c95]',
};

export const ToastViewport = ({ onDismiss, toasts }: ToastViewportProps) => (
  <div className="fixed right-4 top-4 z-[60] grid w-[calc(100vw-2rem)] max-w-sm gap-3">
    <AnimatePresence>
      {toasts.map((toast) => {
        const Icon = toast.type === 'success' ? CheckCircle2 : AlertTriangle;

        return (
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className={`rounded-lg border p-4 shadow-[0_18px_44px_rgba(87,57,70,0.18)] backdrop-blur-xl ${toastClasses[toast.type]}`}
            initial={{ opacity: 0, x: 24 }}
            key={toast.id}
          >
            <div className="flex gap-3">
              <Icon className="mt-0.5 shrink-0" size={19} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{toast.title}</p>
                {toast.description ? <p className="mt-1 text-sm opacity-80">{toast.description}</p> : null}
              </div>
              <button
                aria-label="Скрыть уведомление"
                className="grid h-7 w-7 place-items-center rounded-lg transition hover:bg-white/60"
                onClick={() => onDismiss(toast.id)}
                type="button"
              >
                <X size={15} />
              </button>
            </div>
          </motion.div>
        );
      })}
    </AnimatePresence>
  </div>
);
