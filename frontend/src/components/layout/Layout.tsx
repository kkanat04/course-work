import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import type { PageKey } from '../../types';
import { Header } from './Header';
import { type NavigationItem, Sidebar } from './Sidebar';

interface LayoutProps {
  activePage: PageKey;
  children: ReactNode;
  navigationItems: NavigationItem[];
}

export const Layout = ({ activePage, children, navigationItems }: LayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const activeLabel = useMemo(
    () => navigationItems.find((item) => item.key === activePage)?.label ?? 'Главная',
    [activePage, navigationItems],
  );

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#fffaf7_0%,#fff8f1_45%,#f7f1ff_100%)] text-[#3f3038]">
      <div className="relative min-h-screen lg:pl-[286px]">
        <Sidebar isOpen={isSidebarOpen} items={navigationItems} onClose={() => setIsSidebarOpen(false)} />
        <div className="min-w-0 lg:h-screen lg:overflow-y-auto">
          <Header activeLabel={activeLabel} onMenuClick={() => setIsSidebarOpen(true)} />
          <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
};
