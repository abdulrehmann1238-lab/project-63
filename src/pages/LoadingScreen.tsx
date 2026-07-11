import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDemoState } from '../context/DemoState';

export const LoadingScreen: React.FC = () => {
  const { setCurrentPage } = useDemoState();
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing Registry Engine');

  const textSteps = [
    { threshold: 0, text: 'Initializing Registry Engine...' },
    { threshold: 25, text: 'Syncing Ledger Merkle Roots...' },
    { threshold: 50, text: 'Preparing Tokenization Workspace...' },
    { threshold: 75, text: 'Verifying Compliance Certifications...' },
    { threshold: 92, text: 'Establishing Secure Session...' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        
        // Fast loading curve with micro-pauses
        const increment = Math.max(1, Math.floor(Math.random() * 8));
        const next = Math.min(100, prev + increment);
        
        // Find matching text step
        const currentStep = [...textSteps].reverse().find(step => next >= step.threshold);
        if (currentStep) {
          setLoadingText(currentStep.text);
        }
        
        return next;
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  // Redirect on load finished
  useEffect(() => {
    if (progress === 100) {
      const delay = setTimeout(() => {
        setCurrentPage('landing');
      }, 500);
      return () => clearTimeout(delay);
    }
  }, [progress, setCurrentPage]);

  const handleSkip = () => {
    setCurrentPage('landing');
  };

  return (
    <div className="fixed inset-0 bg-[#F7F8FA] w-screen h-screen flex flex-col items-center justify-center overflow-hidden select-none z-50">
      
      {/* Soft animated background radial gradient */}
      <div className="absolute inset-0 bg-radial-mesh opacity-30 pointer-events-none" />

      {/* Floating geometric particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-brand-blue/10 bg-white/20"
            style={{
              width: `${(i + 1) * 32}px`,
              height: `${(i + 1) * 32}px`,
              top: `${15 + i * 12}%`,
              left: `${10 + i * 14}%`,
            }}
            animate={{
              y: [0, -15, 0],
              x: [0, 10, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 10 + i * 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Logo drawings container */}
      <div className="w-[300px] flex flex-col items-center justify-center text-center space-y-8 z-10">
        
        {/* SVG Drawing Logo */}
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Background trace line */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#E7EBEF"
              strokeWidth="2"
            />
            {/* Draw active line */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#1B365D"
              strokeWidth="2"
              strokeDasharray="251.2"
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: 251.2 - (251.2 * progress) / 100 }}
              transition={{ ease: 'easeInOut' }}
            />
            {/* Floating nodes connecting inside */}
            <motion.polygon
              points="50,25 70,60 30,60"
              fill="transparent"
              stroke="#4A6FA5"
              strokeWidth="1.5"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: progress > 30 ? 1 : 0, scale: progress > 30 ? 1 : 0.8 }}
              className="origin-center"
            />
            {/* Central node core dot */}
            <motion.circle
              cx="50"
              cy="48"
              r="6"
              fill="#6F9B88"
              initial={{ scale: 0 }}
              animate={{ scale: progress > 60 ? 1 : 0 }}
            />
          </svg>
        </div>

        {/* Brand Header */}
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight text-brand-navy">
            OpenReal
          </h2>
          <p className="text-[10px] tracking-widest uppercase font-bold text-text-secondary/60">
            Private Market Registry
          </p>
        </div>

        {/* Progress & Log details */}
        <div className="w-full space-y-3">
          <div className="flex justify-between items-center text-[10px] font-bold text-text-secondary font-sans px-1">
            <span className="truncate">{loadingText}</span>
            <span>{progress}%</span>
          </div>

          {/* Core progress line container */}
          <div className="w-full h-1 bg-[#E7EBEF] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-navy"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Skip button control */}
        <div className="pt-4">
          <button
            onClick={handleSkip}
            className="text-[10px] tracking-tight bg-white border border-borderColor hover:bg-surface text-text-secondary px-3 py-1.5 rounded-lg shadow-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            Skip Initializer
          </button>
        </div>
      </div>

      <style>{`
        .bg-radial-mesh {
          background-image: radial-gradient(circle at center, #D6C6A5 0%, transparent 60%);
        }
      `}</style>
    </div>
  );
};
