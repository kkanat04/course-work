import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-[#d7ad70] bg-gradient-to-r from-[#c88d58] via-[#d8a36f] to-[#b986c9] text-white shadow-[0_14px_34px_rgba(178,119,137,0.28)] hover:translate-y-[-1px] hover:shadow-[0_18px_44px_rgba(178,119,137,0.34)]',
  secondary:
    'border-[#e8d9c7] bg-white/70 text-[#6c5960] shadow-sm hover:bg-white hover:translate-y-[-1px]',
  ghost: 'border-transparent bg-transparent text-[#7d6870] hover:bg-white/70',
  danger:
    'border-[#efb2b2] bg-[#fff1f1] text-[#a33e48] shadow-sm hover:bg-[#ffe6e8] hover:translate-y-[-1px]',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: ReactNode;
  isLoading?: boolean;
  variant?: ButtonVariant;
}

export const Button = ({
  children,
  className = '',
  icon,
  isLoading = false,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) => (
  <button
    className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-55 ${variantClasses[variant]} ${className}`}
    disabled={isLoading || props.disabled}
    type={type}
    {...props}
  >
    {isLoading ? <LoaderCircle className="animate-spin" size={16} /> : icon}
    <span>{children}</span>
  </button>
);
