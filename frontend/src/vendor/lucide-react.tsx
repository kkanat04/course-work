/* eslint-disable react-refresh/only-export-components */
import type { ReactElement, SVGProps } from 'react';

export type LucideIcon = (props: SVGProps<SVGSVGElement> & { size?: number | string }) => ReactElement;

const basePaths = [
  <path key="a" d="M4 7.5h16" />,
  <path key="b" d="M6.5 4.5h11l2.5 5-8 10-8-10 2.5-5Z" />,
  <path key="c" d="M8.5 9.5h7" />,
  <path key="d" d="M10 13h4" />,
];

const makeIcon =
  (children = basePaths): LucideIcon =>
  ({ size = 20, strokeWidth = 1.8, className = '', ...props }) => (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {children}
    </svg>
  );

export const AlertTriangle = makeIcon([
  <path key="a" d="m12 3 10 18H2L12 3Z" />,
  <path key="b" d="M12 9v5" />,
  <path key="c" d="M12 18h.01" />,
]);
export const ArrowDownRight = makeIcon([<path key="a" d="M7 7h10v10" />, <path key="b" d="m17 17-10-10" />]);
export const ArrowUpRight = makeIcon([<path key="a" d="M7 17h10V7" />, <path key="b" d="M7 17 17 7" />]);
export const BadgeDollarSign = makeIcon([<circle key="a" cx="12" cy="12" r="9" />, <path key="b" d="M12 7v10" />, <path key="c" d="M9.5 9.5c1-1.2 5-1 5 1 0 2-5 1-5 3 0 2 4 2.2 5 .7" />]);
export const Bell = makeIcon([<path key="a" d="M6 9a6 6 0 0 1 12 0c0 7 3 6 3 8H3c0-2 3-1 3-8" />, <path key="b" d="M10 21h4" />]);
export const Boxes = makeIcon([<path key="a" d="M7 8 3 10.5v5L7 18l4-2.5v-5L7 8Z" />, <path key="b" d="m13 5 4-2 4 2v5l-4 2-4-2V5Z" />, <path key="c" d="m13 15 4-2 4 2v5l-4 2-4-2v-5Z" />]);
export const BriefcaseBusiness = makeIcon([<path key="a" d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />, <path key="b" d="M4 7h16v12H4z" />, <path key="c" d="M4 12h16" />]);
export const CalendarDays = makeIcon([<path key="a" d="M4 5h16v15H4z" />, <path key="b" d="M8 3v4" />, <path key="c" d="M16 3v4" />, <path key="d" d="M4 10h16" />]);
export const ChartNoAxesCombined = makeIcon([<path key="a" d="M4 19V5" />, <path key="b" d="M4 19h16" />, <path key="c" d="M8 16v-5" />, <path key="d" d="M12 16V8" />, <path key="e" d="M16 16v-8" />, <path key="f" d="m8 11 4-3 4 1 4-5" />]);
export const CheckCircle2 = makeIcon([<circle key="a" cx="12" cy="12" r="9" />, <path key="b" d="m8 12 2.5 2.5L16 9" />]);
export const ChevronDown = makeIcon([<path key="a" d="m6 9 6 6 6-6" />]);
export const CircleDollarSign = BadgeDollarSign;
export const Coins = makeIcon([<ellipse key="a" cx="12" cy="6" rx="7" ry="3" />, <path key="b" d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />, <path key="c" d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />]);
export const Download = makeIcon([<path key="a" d="M12 3v11" />, <path key="b" d="m7 10 5 5 5-5" />, <path key="c" d="M5 21h14" />]);
export const Factory = makeIcon([<path key="a" d="M3 21V9l6 4V9l6 4h6v8H3Z" />, <path key="b" d="M7 18h2" />, <path key="c" d="M12 18h2" />, <path key="d" d="M17 18h2" />]);
export const FileSpreadsheet = makeIcon([<path key="a" d="M6 3h9l3 3v15H6z" />, <path key="b" d="M9 12h6" />, <path key="c" d="M9 16h6" />, <path key="d" d="M12 9v10" />]);
export const FileText = makeIcon([<path key="a" d="M6 3h9l3 3v15H6z" />, <path key="b" d="M9 10h6" />, <path key="c" d="M9 14h6" />, <path key="d" d="M9 18h4" />]);
export const Filter = makeIcon([<path key="a" d="M4 5h16l-6 7v5l-4 2v-7L4 5Z" />]);
export const FlaskConical = makeIcon([<path key="a" d="M10 2v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19L14 8V2" />, <path key="b" d="M8 2h8" />, <path key="c" d="M7 16h10" />]);
export const Gem = makeIcon();
export const Inbox = makeIcon([<path key="a" d="M4 4h16v16H4z" />, <path key="b" d="M4 14h4l2 3h4l2-3h4" />]);
export const Landmark = makeIcon([<path key="a" d="m3 9 9-6 9 6" />, <path key="b" d="M5 10h14" />, <path key="c" d="M7 10v8" />, <path key="d" d="M12 10v8" />, <path key="e" d="M17 10v8" />, <path key="f" d="M4 20h16" />]);
export const LayoutDashboard = makeIcon([<rect key="a" x="4" y="4" width="7" height="7" rx="1" />, <rect key="b" x="13" y="4" width="7" height="5" rx="1" />, <rect key="c" x="13" y="11" width="7" height="9" rx="1" />, <rect key="d" x="4" y="13" width="7" height="7" rx="1" />]);
export const Layers = makeIcon([<path key="a" d="m12 3 9 5-9 5-9-5 9-5Z" />, <path key="b" d="m3 12 9 5 9-5" />, <path key="c" d="m3 16 9 5 9-5" />]);
export const LoaderCircle = makeIcon([<path key="a" d="M21 12a9 9 0 1 1-6.5-8.6" />]);
export const Menu = makeIcon([<path key="a" d="M4 7h16" />, <path key="b" d="M4 12h16" />, <path key="c" d="M4 17h16" />]);
export const MoreHorizontal = makeIcon([<path key="a" d="M6 12h.01" />, <path key="b" d="M12 12h.01" />, <path key="c" d="M18 12h.01" />]);
export const PackageCheck = makeIcon([<path key="a" d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />, <path key="b" d="m9 12 2 2 4-4" />]);
export const PackagePlus = makeIcon([<path key="a" d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />, <path key="b" d="M12 9v6" />, <path key="c" d="M9 12h6" />]);
export const Pencil = makeIcon([<path key="a" d="M4 20h4L19 9l-4-4L4 16v4Z" />, <path key="b" d="m13 7 4 4" />]);
export const Plus = makeIcon([<path key="a" d="M12 5v14" />, <path key="b" d="M5 12h14" />]);
export const ReceiptText = makeIcon([<path key="a" d="M6 3h12v18l-2-1-2 1-2-1-2 1-2-1-2 1V3Z" />, <path key="b" d="M9 8h6" />, <path key="c" d="M9 12h6" />, <path key="d" d="M9 16h4" />]);
export const RotateCcw = makeIcon([<path key="a" d="M4 4v6h6" />, <path key="b" d="M5 10a8 8 0 1 0 2.3-5.7L4 7" />]);
export const Ruler = makeIcon([<path key="a" d="m4 17 13-13 3 3L7 20 4 17Z" />, <path key="b" d="m8 13 2 2" />, <path key="c" d="m11 10 2 2" />, <path key="d" d="m14 7 2 2" />]);
export const Save = makeIcon([<path key="a" d="M5 4h12l2 2v14H5z" />, <path key="b" d="M8 4v6h8" />, <path key="c" d="M8 20v-6h8v6" />]);
export const Search = makeIcon([<circle key="a" cx="11" cy="11" r="7" />, <path key="b" d="m16 16 4 4" />]);
export const ShieldCheck = makeIcon([<path key="a" d="M12 3 5 6v5c0 5 3.5 8 7 10 3.5-2 7-5 7-10V6l-7-3Z" />, <path key="b" d="m8.5 12 2.2 2.2L15.5 9" />]);
export const ShoppingBag = makeIcon([<path key="a" d="M6 8h12l1 13H5L6 8Z" />, <path key="b" d="M9 8a3 3 0 0 1 6 0" />]);
export const Sparkles = makeIcon([<path key="a" d="m12 3 1.6 5.2L19 10l-5.4 1.8L12 17l-1.6-5.2L5 10l5.4-1.8L12 3Z" />, <path key="b" d="m5 17 .8 2.2L8 20l-2.2.8L5 23l-.8-2.2L2 20l2.2-.8L5 17Z" />]);
export const Store = makeIcon([<path key="a" d="M4 10h16l-1-5H5l-1 5Z" />, <path key="b" d="M6 10v10h12V10" />, <path key="c" d="M9 20v-6h6v6" />]);
export const Trash2 = makeIcon([<path key="a" d="M4 7h16" />, <path key="b" d="M10 11v6" />, <path key="c" d="M14 11v6" />, <path key="d" d="M6 7l1 14h10l1-14" />, <path key="e" d="M9 7V4h6v3" />]);
export const TrendingDown = makeIcon([<path key="a" d="m4 7 6 6 4-4 6 6" />, <path key="b" d="M20 10v5h-5" />]);
export const TrendingUp = makeIcon([<path key="a" d="m4 17 6-6 4 4 6-8" />, <path key="b" d="M15 7h5v5" />]);
export const UserRound = makeIcon([<circle key="a" cx="12" cy="8" r="4" />, <path key="b" d="M5 21a7 7 0 0 1 14 0" />]);
export const UsersRound = makeIcon([<path key="a" d="M16 21a5 5 0 0 0-8 0" />, <circle key="b" cx="12" cy="8" r="4" />, <path key="c" d="M22 21a4 4 0 0 0-5-3.8" />, <path key="d" d="M2 21a4 4 0 0 1 5-3.8" />]);
export const WalletCards = makeIcon([<path key="a" d="M4 7h16v12H4z" />, <path key="b" d="M4 10h16" />, <path key="c" d="M15 15h3" />]);
export const WandSparkles = makeIcon([<path key="a" d="m4 20 12-12" />, <path key="b" d="m14 4 6 6" />, <path key="c" d="m15 5-2 2 4 4 2-2" />, <path key="d" d="m6 4 .8 2.2L9 7l-2.2.8L6 10l-.8-2.2L3 7l2.2-.8L6 4Z" />]);
export const X = makeIcon([<path key="a" d="M6 6 18 18" />, <path key="b" d="M18 6 6 18" />]);
