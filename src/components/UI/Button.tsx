import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sage' | 'emerald';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-sans font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand-blue/30 disabled:opacity-50 disabled:cursor-not-allowed select-none";
  
  const variants = {
    primary: "bg-brand-navy text-white hover:bg-brand-navy/95 active:bg-brand-navy/90 shadow-[0_1px_2px_rgba(27,54,93,0.08)]",
    secondary: "bg-surface text-text-primary hover:bg-borderColor/50 active:bg-borderColor",
    outline: "border border-borderColor bg-white text-text-primary hover:bg-surface active:bg-borderColor/20",
    ghost: "text-text-secondary hover:text-text-primary hover:bg-surface active:bg-borderColor/20",
    sage: "bg-brand-sage text-white hover:bg-brand-sage/95 active:bg-brand-sage/90 shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
    emerald: "bg-brand-emerald text-white hover:bg-brand-emerald/95 active:bg-brand-emerald/90 shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs font-semibold tracking-tight",
    md: "px-4 py-2 text-sm tracking-tight",
    lg: "px-5 py-2.5 text-base tracking-tight",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <motion.button
      whileHover={disabled ? {} : { y: -1, scale: 1.01 }}
      whileTap={disabled ? {} : { scale: 0.98, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
};
