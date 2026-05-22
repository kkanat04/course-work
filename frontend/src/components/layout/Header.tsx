import { Bell, ChevronDown, Menu, Sparkles } from 'lucide-react';
import { Button } from '../Button';

interface HeaderProps {
  activeLabel: string;
  onMenuClick: () => void;
}

export const Header = ({ activeLabel, onMenuClick }: HeaderProps) => (
  <header className="sticky top-0 z-20 border-b border-white/70 bg-[#fffaf7]/80 px-4 py-4 backdrop-blur-2xl sm:px-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Открыть меню"
          className="grid h-10 w-10 place-items-center rounded-lg border border-[#ead9cf] bg-white/75 text-[#6f5a64] shadow-sm lg:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <Menu size={19} />
        </button>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase text-[#b4845a]">CRM/ERP для косметического производства</p>
          <h1 className="truncate text-xl font-semibold text-[#3f3038] sm:text-2xl">{activeLabel}</h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button icon={<Sparkles size={16} />} variant="secondary">
          Luxury Beauty
        </Button>
        <button
          aria-label="Уведомления"
          className="grid h-10 w-10 place-items-center rounded-lg border border-[#ead9cf] bg-white/75 text-[#7a626c] shadow-sm transition hover:bg-white"
          type="button"
        >
          <Bell size={17} />
        </button>
        <button
          className="hidden min-h-10 items-center gap-2 rounded-lg border border-[#ead9cf] bg-white/75 px-3 text-sm font-semibold text-[#695761] shadow-sm transition hover:bg-white sm:flex"
          type="button"
        >
          Lumiere Lab
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  </header>
);
