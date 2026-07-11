import React, { useState } from 'react';
import { Bell, Search, ShieldCheck, Check } from 'lucide-react';
import { useDemoState } from '../../context/DemoState';
import { CommandPalette } from '../UI/CommandPalette';

export const Header: React.FC = () => {
  const { notifications, setNotifications, currentTenant } = useDemoState();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <header className="h-[64px] border-b border-borderColor bg-white px-6 flex items-center justify-between sticky top-0 z-25 select-none">
      {/* Search trigger button */}
      <div className="w-96">
        <button
          onClick={() => setIsCmdOpen(true)}
          className="w-full flex items-center justify-between border border-borderColor bg-surface/50 rounded-lg px-3 py-1.5 text-left text-xs text-text-secondary hover:bg-surface hover:border-brand-blue/20 transition-all duration-200"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-text-secondary" />
            <span className="font-sans font-medium">Search ledger, investors, assets...</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] bg-white border border-borderColor px-1.5 py-0.5 rounded font-mono font-bold shadow-sm">Ctrl</span>
            <span className="text-[10px] bg-white border border-borderColor px-1.5 py-0.5 rounded font-mono font-bold shadow-sm">K</span>
          </div>
        </button>
      </div>

      {/* Right control utilities */}
      <div className="flex items-center gap-4">
        {/* Network connection LED anchor */}
        <div className="flex items-center gap-2 border border-borderColor bg-surface/30 px-3 py-1.5 rounded-lg select-none">
          <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald" />
          <span className="text-[10px] font-bold text-brand-navy tracking-tight">SEC FEDERATED LEDGER</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald pulse-dot inline-block" />
        </div>

        {/* Notifications utility bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 border border-borderColor hover:bg-surface rounded-lg relative transition-colors"
          >
            <Bell className="w-4 h-4 text-text-primary" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-navy text-[9px] font-bold text-white flex items-center justify-center rounded-full border border-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown card */}
          {showNotifications && (
            <div className="absolute right-0 top-11 bg-white border border-borderColor shadow-lg rounded-xl w-80 overflow-hidden z-40">
              <div className="p-3 border-b border-borderColor bg-surface/50 flex items-center justify-between">
                <span className="text-xs font-bold text-text-primary">System Notifications</span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[10px] text-brand-blue hover:text-brand-navy font-semibold flex items-center gap-1"
                  >
                    Mark all read <Check className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="divide-y divide-borderColor max-h-60 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-text-secondary">No notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markRead(n.id)}
                      className={`p-3 cursor-pointer hover:bg-surface/50 transition-colors ${
                        !n.read ? 'bg-brand-blue/5' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-brand-navy">{n.title}</span>
                        <span className="text-[9px] text-text-secondary/70">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-text-secondary mt-0.5 leading-snug">{n.desc}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Associated Command Palette overlay */}
      <CommandPalette isOpen={isCmdOpen} onClose={() => setIsCmdOpen(false)} />
    </header>
  );
};
