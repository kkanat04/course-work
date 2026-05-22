import type { LucideIcon } from 'lucide-react';
import { Sparkles, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import type { PageKey } from '../../types';

export interface NavigationItem {
  icon: LucideIcon;
  key: PageKey;
  label: string;
  path: string;
}

interface SidebarProps {
  isOpen: boolean;
  items: NavigationItem[];
  onClose: () => void;
}

export const Sidebar = ({ isOpen, items, onClose }: SidebarProps) => (
  <>
    <div
      className={`fixed inset-0 z-30 bg-[#3f3038]/30 backdrop-blur-sm transition lg:hidden ${
        isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      onClick={onClose}
    />
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-[286px] overflow-y-auto border-r border-white/70 bg-white/80 px-4 py-5 shadow-[16px_0_60px_rgba(115,85,98,0.15)] backdrop-blur-2xl transition duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="mb-8 flex items-center justify-between">
        <NavLink
          className="flex items-center gap-3 text-left"
          onClick={() => {
            onClose();
          }}
          to="/"
        >
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br from-[#d49a67] via-[#d9b078] to-[#b78ad9] text-white shadow-[0_12px_26px_rgba(180,116,121,0.28)]">
            <Sparkles size={20} />
          </span>
          <span>
            <span className="block text-base font-semibold text-[#3f3038]">Lumiere ERP</span>
            <span className="block text-xs font-medium text-[#9a8790]">Highlighter studio</span>
          </span>
        </NavLink>
        <button
          aria-label="Закрыть меню"
          className="grid h-9 w-9 place-items-center rounded-lg text-[#765f69] transition hover:bg-white/80 lg:hidden"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="grid gap-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold transition ${
                isActive
                  ? 'bg-gradient-to-r from-[#fff4df] via-white to-[#f7efff] text-[#8a5b31] shadow-sm'
                  : 'text-[#76656d] hover:bg-white/60 hover:text-[#473840]'
              }`}
              end={item.path === '/'}
              key={item.key}
              onClick={() => {
                onClose();
              }}
              to={item.path}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-8 rounded-lg border border-[#ead9cf] bg-[#fff8ef]/80 p-4">
        <p className="text-sm font-semibold text-[#4a3a42]">Бизнес-процесс</p>
        <p className="mt-2 text-xs leading-5 text-[#8d7b83]">
          Бюджет пополняется продажами, сырьё расходуется производством, а закупки контролируются лимитом средств.
        </p>
      </div>
    </aside>
  </>
);
