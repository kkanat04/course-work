import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  accent?: 'rose' | 'gold' | 'violet' | 'green';
  icon: ReactNode;
  label: string;
  meta?: string;
  value: string;
}

const accentClasses = {
  gold: 'from-[#fff6df] via-white to-[#f5e6cb] text-[#a57432]',
  green: 'from-[#effaf2] via-white to-[#e7f4f0] text-[#4f8b64]',
  rose: 'from-[#fff0f3] via-white to-[#f7e6e0] text-[#b36b72]',
  violet: 'from-[#f4efff] via-white to-[#efe9ff] text-[#7b5cc7]',
};

export const StatCard = ({ accent = 'rose', icon, label, meta, value }: StatCardProps) => (
  <motion.div
    className={`rounded-lg border border-white/75 bg-gradient-to-br p-5 shadow-[0_18px_54px_rgba(109,82,96,0.13)] ${accentClasses[accent]}`}
    initial={{ opacity: 0, y: 14 }}
    whileHover={{ y: -3 }}
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[#8f7f86]">{label}</p>
        <p className="mt-2 text-2xl font-semibold text-[#382d33]">{value}</p>
      </div>
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/80 bg-white/75 shadow-sm">
        {icon}
      </div>
    </div>
    {meta ? <p className="mt-4 text-sm text-[#8a7780]">{meta}</p> : null}
  </motion.div>
);
