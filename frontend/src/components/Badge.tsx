import type { ReactNode } from 'react';

type BadgeTone = 'champagne' | 'rose' | 'violet' | 'green' | 'red' | 'pearl';

const toneClasses: Record<BadgeTone, string> = {
  champagne: 'border-[#e5c98e]/60 bg-[#fff7e6] text-[#7d5b19]',
  rose: 'border-[#e7b9ae]/70 bg-[#fff0f3] text-[#9b4d5e]',
  violet: 'border-[#cdbdf8]/70 bg-[#f3efff] text-[#6f4cc2]',
  green: 'border-[#b9dcc7]/70 bg-[#effaf3] text-[#3e7c54]',
  red: 'border-[#f2b7b7]/70 bg-[#fff1f1] text-[#b84545]',
  pearl: 'border-white/70 bg-white/70 text-[#655f66]',
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
}

export const Badge = ({ children, tone = 'pearl' }: BadgeProps) => (
  <span
    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold shadow-sm ${toneClasses[tone]}`}
  >
    {children}
  </span>
);
