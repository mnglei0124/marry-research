import { StepStatus } from '@/lib/types';

interface ProgressBadgeProps {
  status: StepStatus;
  small?: boolean;
}

export default function ProgressBadge({ status, small = false }: ProgressBadgeProps) {
  const sizeClasses = small ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';
  
  const statusConfig = {
    locked: {
      bg: 'bg-[#F7F5F3]',
      text: 'text-[#6B6B6B]',
      label: 'Locked',
      icon: '🔒',
    },
    current: {
      bg: 'bg-[#E6E6FA]',
      text: 'text-[#4A4A4A]',
      label: 'In Progress',
      icon: '✨',
    },
    completed: {
      bg: 'bg-[#FFDAB9]',
      text: 'text-[#4A4A4A]',
      label: 'Completed',
      icon: '✓',
    },
  };

  const config = statusConfig[status];

  return (
    <span 
      className={`inline-flex items-center gap-1.5 ${sizeClasses} ${config.bg} ${config.text} rounded-full font-medium transition-all duration-300`}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </span>
  );
}
