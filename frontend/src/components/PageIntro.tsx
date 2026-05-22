import type { ReactNode } from 'react';

interface PageIntroProps {
  actions?: ReactNode;
  description: string;
  eyebrow?: string;
  title: string;
}

export const PageIntro = ({ actions, description, eyebrow = 'Лабораторная работа №6', title }: PageIntroProps) => (
  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase text-[#b4845a]">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-semibold text-[#3f3038] sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-[#887780]">{description}</p>
    </div>
    {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
  </div>
);
