import Link from 'next/link';
import { JourneyStep } from '@/lib/types';
import { StepStatus } from '@/lib/types';
import ProgressBadge from './ProgressBadge';

interface TimelineStepCardProps {
  step: JourneyStep;
  status: StepStatus;
  isLast?: boolean;
}

export default function TimelineStepCard({ step, status, isLast = false }: TimelineStepCardProps) {
  const isClickable = status !== 'locked';
  
  const CardContent = () => (
    <div className="relative">
      {/* Timeline connector */}
      {!isLast && (
        <div className="absolute left-6 top-16 w-0.5 h-full bg-[#FFE4E1]/40" />
      )}
      
      <div className={`
        relative bg-white rounded-xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.06)] border-2 transition-all duration-300
        ${status === 'locked' ? 'border-[#F7F5F3] opacity-60' : 'border-[#FFE4E1]/30'}
        ${isClickable ? 'hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:border-[#FFB6C1]/40 cursor-pointer' : 'cursor-not-allowed'}
      `}>
        {/* Step number circle */}
        <div className={`
          absolute -left-3 top-6 w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg transition-all duration-300
          ${status === 'completed' ? 'bg-[#FFDAB9] text-white' : ''}
          ${status === 'current' ? 'bg-[#E6E6FA] text-[#4A4A4A]' : ''}
          ${status === 'locked' ? 'bg-[#F7F5F3] text-[#6B6B6B]' : ''}
        `}>
          {status === 'completed' ? '✓' : step.id}
        </div>

        <div className="ml-12">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xl font-display font-semibold text-[#4A4A4A]">
              {step.title}
            </h3>
            <ProgressBadge status={status} small />
          </div>
          
          <p className="text-[#6B6B6B] text-sm leading-relaxed">
            {step.shortDescription}
          </p>
          
          {isClickable && (
            <div className="mt-4 text-sm text-[#FFB6C1] font-medium">
              View Details →
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (isClickable) {
    return (
      <Link href={`/steps/${step.slug}`}>
        <CardContent />
      </Link>
    );
  }

  return <CardContent />;
}
