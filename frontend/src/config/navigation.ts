import {
  Boxes,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Factory,
  FlaskConical,
  LayoutDashboard,
  PackageCheck,
  ReceiptText,
  Ruler,
  ShoppingBag,
  UsersRound,
  WalletCards,
} from 'lucide-react';
import type { NavigationItem } from '../components/layout/Sidebar';
import type { PageKey } from '../types';

export const navigationItems: NavigationItem[] = [
  { key: 'dashboard', label: 'Главная', icon: LayoutDashboard, path: '/' },
  { key: 'rawMaterials', label: 'Сырьё', icon: Boxes, path: '/raw-materials' },
  { key: 'products', label: 'Готовая продукция', icon: PackageCheck, path: '/products' },
  { key: 'units', label: 'Единицы измерения', icon: Ruler, path: '/units' },
  { key: 'employees', label: 'Сотрудники', icon: UsersRound, path: '/employees' },
  { key: 'positions', label: 'Должности', icon: BriefcaseBusiness, path: '/positions' },
  { key: 'ingredients', label: 'Ингредиенты', icon: FlaskConical, path: '/ingredients' },
  { key: 'budget', label: 'Бюджет', icon: WalletCards, path: '/budget' },
  { key: 'purchases', label: 'Закупка сырья', icon: ReceiptText, path: '/purchases' },
  { key: 'sales', label: 'Продажа продукции', icon: ShoppingBag, path: '/sales' },
  { key: 'manufacturing', label: 'Производство продукции', icon: Factory, path: '/manufacturing' },
  { key: 'reports', label: 'Отчёты', icon: ChartNoAxesCombined, path: '/reports' },
];

export const pageFromPath = (path: string): PageKey =>
  navigationItems.find((item) => item.path === path)?.key ?? 'dashboard';
