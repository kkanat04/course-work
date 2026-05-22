import type { ReactNode } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { Button } from './Button';

interface ReportCardProps {
  children: ReactNode;
  onExport: (format: 'PDF' | 'Excel') => void;
  title: string;
}

export const ReportCard = ({ children, onExport, title }: ReportCardProps) => (
  <section className="rounded-lg border border-white/70 bg-white/70 p-5 shadow-[0_18px_60px_rgba(119,92,104,0.12)] backdrop-blur-xl">
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-lg border border-[#eddccf] bg-[#fff8ef] text-[#b47a4d]">
          <Download size={18} />
        </div>
        <h3 className="font-semibold text-[#3f3038]">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button icon={<FileText size={16} />} onClick={() => onExport('PDF')} variant="secondary">
          Экспорт PDF
        </Button>
        <Button icon={<FileSpreadsheet size={16} />} onClick={() => onExport('Excel')} variant="secondary">
          Экспорт Excel
        </Button>
      </div>
    </div>
    {children}
  </section>
);
