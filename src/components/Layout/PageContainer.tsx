import React from 'react';
import { motion } from 'framer-motion';

interface PageContainerProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  title,
  subtitle,
  action,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      className="p-6 md:p-8 max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-6 overflow-y-auto"
    >
      {/* Optional Top Page Header Section */}
      {(title || subtitle || action) && (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-borderColor pb-5 select-none">
          <div>
            {title && (
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary font-sans leading-none">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1.5 leading-none">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="flex items-center gap-3">{action}</div>}
        </div>
      )}

      {/* Main Page Body Content */}
      <div className="flex-1 flex flex-col w-full">
        {children}
      </div>
    </motion.div>
  );
};
