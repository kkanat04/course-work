import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import type { SelectOption } from '../types';

const controlClasses =
  'min-h-11 w-full rounded-lg border border-[#ead9cf] bg-white/75 px-3.5 py-2.5 text-sm text-[#46383e] outline-none transition placeholder:text-[#b3a4aa] focus:border-[#d4a167] focus:bg-white focus:ring-4 focus:ring-[#f6dec5]/70';

interface FieldShellProps {
  children: ReactNode;
  hint?: string;
  label: string;
}

const FieldShell = ({ children, hint, label }: FieldShellProps) => (
  <label className="grid gap-1.5">
    <span className="text-sm font-semibold text-[#67545d]">{label}</span>
    {children}
    {hint ? <span className="text-xs text-[#95858c]">{hint}</span> : null}
  </label>
);

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hint?: string;
  label: string;
}

export const FormInput = ({ className = '', hint, inputMode, label, type, ...props }: FormInputProps) => {
  const isNumeric = type === 'number';

  return (
    <FieldShell hint={hint} label={label}>
      <input
        className={`${controlClasses} ${className}`}
        inputMode={isNumeric ? 'decimal' : inputMode}
        type={isNumeric ? 'text' : type}
        {...props}
      />
    </FieldShell>
  );
};

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hint?: string;
  label: string;
  options: SelectOption[];
}

export const SelectInput = ({ className = '', hint, label, options, ...props }: SelectInputProps) => (
  <FieldShell hint={hint} label={label}>
    <select className={`${controlClasses} appearance-none ${className}`} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </FieldShell>
);

interface TextAreaInputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hint?: string;
  label: string;
}

export const TextAreaInput = ({ className = '', hint, label, ...props }: TextAreaInputProps) => (
  <FieldShell hint={hint} label={label}>
    <textarea className={`${controlClasses} min-h-24 resize-none ${className}`} {...props} />
  </FieldShell>
);
