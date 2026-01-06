import { ReactNode } from 'react';

interface InfoCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function InfoCard({ title, children, className = '' }: InfoCardProps) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#FFE4E1]/20 ${className}`}>
      {title && (
        <h3 className="text-lg font-display font-semibold text-[#4A4A4A] mb-3">
          {title}
        </h3>
      )}
      <div className="text-[#6B6B6B] leading-relaxed">
        {children}
      </div>
    </div>
  );
}
