import { ButtonHTMLAttributes, ReactNode } from 'react';

interface SoftButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
}

export default function SoftButton({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}: SoftButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-[#FFB6C1] text-white hover:bg-[#FFC1CC] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]',
    secondary: 'bg-[#F5E6D3] text-[#4A4A4A] hover:bg-[#FFE4E1] hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]',
    ghost: 'bg-transparent text-[#4A4A4A] hover:bg-[#F7F5F3]',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
