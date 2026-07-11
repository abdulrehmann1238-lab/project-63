import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, TrendingUp, Cpu, Users, PieChart, 
  ShieldCheck, Sliders, CreditCard, ChevronLeft, ChevronRight, 
  Building2, ArrowUpDown
} from 'lucide-react';
import { useDemoState } from '../../context/DemoState';

export const Sidebar: React.FC = () => {
  const { currentPage, setCurrentPage, currentTenant, setCurrentTenant } = useDemoState();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showTenantMenu, setShowTenantMenu] = useState(false);

  const menuItems = [
    {
      category: 'Core Registry',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'opportunities', label: 'Opportunities', icon: TrendingUp },
        { id: 'wizard', label: 'Tokenize Asset', icon: Cpu },
      ]
    },
    {
      category: 'Ledger & Compliance',
      items: [
        { id: 'registry', label: 'Investor Registry', icon: Users },
        { id: 'captable', label: 'Registry Cap Table', icon: PieChart },
        { id: 'compliance', label: 'Compliance Desk', icon: ShieldCheck },
      ]
    },
    {
      category: 'Operations',
      items: [
        { id: 'admin', label: 'Operator Control', icon: Sliders },
        { id: 'billing', label: 'Profile & Billing', icon: CreditCard },
      ]
    }
  ];

  const tenants = ['Apex Capital Corp', 'Global Private Desk', 'Lexington Trust LP'];

  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId);
  };

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 72 : 256 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="bg-white border-r border-borderColor h-screen sticky top-0 flex flex-col justify-between select-none z-30"
    >
      <div>
        {/* Top Branding Section */}
        <div className="p-4 border-b border-borderColor flex items-center justify-between h-[64px]">
          <div className="flex items-center gap-3 overflow-hidden cursor-pointer" onClick={() => setCurrentPage('landing')}>
            {/* SVG Logo Mark */}
            <div className="w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
              <span className="text-white font-serif text-sm font-bold tracking-widest">O</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/30 to-transparent pointer-events-none" />
            </div>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-sans font-bold text-text-primary text-base tracking-tighter"
              >
                OpenReal
              </motion.span>
            )}
          </div>

          {!isCollapsed && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="text-text-secondary hover:text-text-primary hover:bg-surface p-1.5 rounded-md transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Dynamic Tenant Switcher */}
        {!isCollapsed ? (
          <div className="p-3 border-b border-borderColor relative">
            <button
              onClick={() => setShowTenantMenu(!showTenantMenu)}
              className="w-full flex items-center justify-between bg-surface/50 border border-borderColor rounded-lg px-3 py-2 text-left hover:bg-surface hover:border-brand-blue/20 transition-all duration-200"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <Building2 className="w-4 h-4 text-brand-blue shrink-0" />
                <span className="text-xs font-bold text-text-primary truncate">{currentTenant}</span>
              </div>
              <ArrowUpDown className="w-3.5 h-3.5 text-text-secondary shrink-0" />
            </button>

            {/* Tenant switcher dropdown */}
            {showTenantMenu && (
              <div className="absolute top-[54px] left-3 right-3 bg-white border border-borderColor rounded-lg shadow-lg py-1 z-40">
                {tenants.map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setCurrentTenant(t);
                      setShowTenantMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-semibold hover:bg-surface transition-colors ${
                      currentTenant === t ? 'text-brand-blue bg-surface/50' : 'text-text-primary'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="py-4 border-b border-borderColor flex justify-center">
            <Building2 className="w-5 h-5 text-brand-blue" />
          </div>
        )}

        {/* Nav Menu Category Loops */}
        <nav className="p-3 space-y-6">
          {menuItems.map((cat, catIdx) => (
            <div key={catIdx} className="space-y-1">
              {!isCollapsed && (
                <p className="text-[10px] font-bold text-text-secondary/50 uppercase tracking-wider px-3 mb-2 select-none">
                  {cat.category}
                </p>
              )}
              <div className="space-y-0.5">
                {cat.items.map((item) => {
                  const isActive = currentPage === item.id;
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      onClick={() => handlePageChange(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150 relative ${
                        isActive 
                          ? 'text-brand-navy font-semibold bg-surface' 
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface/50 font-medium'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-brand-blue' : 'text-text-secondary'}`} />
                      {!isCollapsed && (
                        <span className="text-xs tracking-tight select-none">
                          {item.label}
                        </span>
                      )}
                      
                      {/* Active indicator bar */}
                      {isActive && !isCollapsed && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-2 bottom-2 w-1 bg-brand-blue rounded-r-md"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Expand button (Visible when sidebar collapsed) */}
      <div className="p-4 border-t border-borderColor">
        {isCollapsed ? (
          <button
            onClick={() => setIsCollapsed(false)}
            className="w-full flex justify-center text-text-secondary hover:text-text-primary hover:bg-surface p-1.5 rounded-md transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="flex items-center gap-3">
            {/* Mock User Avatar */}
            <div className="w-8 h-8 rounded-full bg-brand-sage/20 border border-brand-sage/30 flex items-center justify-center font-bold text-xs text-brand-navy shrink-0 select-none">
              OP
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-text-primary truncate">Operator Desk</p>
              <p className="text-[10px] text-text-secondary truncate">operator@openreal.io</p>
            </div>
          </div>
        )}
      </div>
    </motion.aside>
  );
};
