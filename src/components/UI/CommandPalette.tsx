import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, User, TrendingUp, Cpu, Settings, ShieldAlert } from 'lucide-react';
import { useDemoState } from '../../context/DemoState';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const { setCurrentPage, assets, investors } = useDemoState();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Handle global shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen) {
        if (e.key === 'Escape') {
          onClose();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, filteredItems.length - 1));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (filteredItems[selectedIndex]) {
            handleAction(filteredItems[selectedIndex]);
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, query]);

  // Combine items to search
  const items = [
    // Navigation
    { id: 'nav-dashboard', title: 'Go to Dashboard', category: 'Navigation', icon: Compass, action: () => setCurrentPage('dashboard') },
    { id: 'nav-opp', title: 'Explore Market Opportunities', category: 'Navigation', icon: TrendingUp, action: () => setCurrentPage('opportunities') },
    { id: 'nav-wiz', title: 'Tokenize Asset (Wizard)', category: 'Navigation', icon: Cpu, action: () => setCurrentPage('wizard') },
    { id: 'nav-reg', title: 'Investor Ledger & Registry', category: 'Navigation', icon: User, action: () => setCurrentPage('registry') },
    { id: 'nav-cap', title: 'Registry Cap Table', category: 'Navigation', icon: Compass, action: () => setCurrentPage('captable') },
    { id: 'nav-comp', title: 'KYC & Compliance Dashboard', category: 'Navigation', icon: ShieldAlert, action: () => setCurrentPage('compliance') },
    { id: 'nav-admin', title: 'Tenant Settings & API Explorer', category: 'Navigation', icon: Settings, action: () => setCurrentPage('admin') },
    { id: 'nav-bill', title: 'Billing & Subscriptions', category: 'Navigation', icon: Settings, action: () => setCurrentPage('billing') },

    // Dynamic Assets
    ...assets.map(asset => ({
      id: `asset-${asset.id}`,
      title: `View Asset: ${asset.name} (${asset.ticker})`,
      category: 'Registry Assets',
      icon: TrendingUp,
      action: () => {
        setCurrentPage('opportunities');
      }
    })),

    // Dynamic Investors
    ...investors.map(inv => ({
      id: `inv-${inv.id}`,
      title: `Search Investor: ${inv.name} (${inv.email})`,
      category: 'Investor Ledger',
      icon: User,
      action: () => {
        setCurrentPage('registry');
      }
    }))
  ];

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleAction = (item: typeof items[0]) => {
    item.action();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-navy/15 backdrop-blur-[4px] z-50 flex items-center justify-center p-4"
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: -10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: -10 }}
              transition={{ type: 'spring', duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-borderColor shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden flex flex-col h-[400px]"
            >
              {/* Search input bar */}
              <div className="flex items-center border-b border-borderColor px-4 py-3 bg-surface/30">
                <Search className="w-4 h-4 text-text-secondary mr-3" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search assets, registry, navigation..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  className="w-full bg-transparent text-sm text-text-primary focus:outline-none placeholder-text-secondary/70 font-sans"
                />
                <span className="text-[10px] border border-borderColor bg-white text-text-secondary px-1.5 py-0.5 rounded font-mono select-none">
                  ESC
                </span>
              </div>

              {/* Items listing */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-4">
                    <p className="text-sm font-semibold text-text-secondary">No results found</p>
                    <p className="text-xs text-text-secondary/60 mt-1">Try searching for "SpaceX", "Cap Table" or "KYC"</p>
                  </div>
                ) : (
                  Object.entries(
                    filteredItems.reduce((acc, item) => {
                      if (!acc[item.category]) acc[item.category] = [];
                      acc[item.category].push(item);
                      return acc;
                    }, {} as Record<string, typeof filteredItems>)
                  ).map(([category, catItems]) => (
                    <div key={category} className="space-y-1">
                      <p className="text-[9px] font-bold tracking-wider text-text-secondary/50 uppercase px-3 pt-2 pb-1">
                        {category}
                      </p>
                      {catItems.map((item) => {
                        const globalIndex = filteredItems.indexOf(item);
                        const isSelected = globalIndex === selectedIndex;
                        const Icon = item.icon;

                        return (
                          <div
                            key={item.id}
                            onClick={() => handleAction(item)}
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors duration-150 ${
                              isSelected ? 'bg-surface text-brand-navy' : 'text-text-primary'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className={`w-4 h-4 ${isSelected ? 'text-brand-blue' : 'text-text-secondary'}`} />
                              <span className="text-xs font-semibold">{item.title}</span>
                            </div>
                            {isSelected && (
                              <span className="text-[10px] text-brand-blue font-semibold tracking-tight">
                                Execute ↵
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Keyboard shortcuts footer banner */}
              <div className="bg-surface border-t border-borderColor px-4 py-2 flex items-center justify-between text-[10px] text-text-secondary select-none font-sans font-medium">
                <div className="flex gap-4">
                  <span><span className="font-mono">↑↓</span> Navigate</span>
                  <span><span className="font-mono">↵</span> Select</span>
                </div>
                <span>Command Palette</span>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
