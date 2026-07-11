import React, { useState } from 'react';
import { useDemoState } from '../context/DemoState';
import { Card, CardHeader, CardContent, CardTitle } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { ShieldCheck, ToggleLeft, ToggleRight, Key, Cpu, RefreshCw, Terminal, Eye, EyeOff } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { featureFlags, toggleFeatureFlag, currentTenant, auditLogs } = useDemoState();
  const [apiKey, setApiKey] = useState('op_live_4a9b23f8c7e1d5e6a9f023b4');
  const [showKey, setShowKey] = useState(false);
  const [apiLogs, setApiLogs] = useState<string[]>([
    'GET /v1/ledger 200 OK - 4ms',
    'POST /v1/eligibility/verify 200 OK - 12ms',
    'GET /v1/assets/SPACEX-N/captable 200 OK - 8ms'
  ]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  const handleRotateKey = () => {
    const randomHex = Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    setApiKey(`op_live_${randomHex}`);
  };

  const handleRefreshTerminal = () => {
    setLoadingLogs(true);
    setTimeout(() => {
      setLoadingLogs(false);
      const newEndpoints = [
        'GET /v1/tenants 200 OK - 5ms',
        'POST /v1/transactions/settle 201 Created - 15ms',
        'GET /v1/investors/inv-1/holdings 200 OK - 6ms'
      ];
      setApiLogs(prev => [...newEndpoints, ...prev.slice(0, 5)]);
    }, 600);
  };

  return (
    <div className="space-y-6 select-none font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-5 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Operator Controls & Tenant Settings
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Toggle platform engine properties, rotate developer API keys, and monitor registry integration request lines.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Feature Flags */}
        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>System Engine Flags</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              {[
                { 
                  key: 'secondaryTrading', 
                  title: 'Secondary Market Trading', 
                  desc: 'Allow peer-to-peer share transfers between accredited investors.' 
                },
                { 
                  key: 'autoCompliance', 
                  title: 'Automated KYC/AML Clearance', 
                  desc: 'Automatically approve subscriptions and transfers that clear check rules.' 
                },
                { 
                  key: 'mfaEnforced', 
                  title: 'Enforced Multi-Factor Login', 
                  desc: 'Mandate device token challenge checks for all administrative logins.' 
                },
                { 
                  key: 'eligibilityCheck', 
                  title: 'Eligibility Whitelist Engine', 
                  desc: 'Block ledger transactions involving addresses without approved compliance certificates.' 
                }
              ].map((flag) => {
                const isActive = featureFlags[flag.key as keyof typeof featureFlags];
                return (
                  <div key={flag.key} className="flex items-center justify-between border border-borderColor/60 rounded-xl p-3.5 hover:border-brand-blue/20 transition-all">
                    <div className="space-y-0.5 max-w-[80%]">
                      <h4 className="text-xs font-bold text-brand-navy">{flag.title}</h4>
                      <p className="text-[10px] text-text-secondary">{flag.desc}</p>
                    </div>
                    <button
                      onClick={() => toggleFeatureFlag(flag.key as any)}
                      className="text-text-primary hover:text-brand-blue transition-colors"
                    >
                      {isActive ? (
                        <ToggleRight className="w-8 h-8 text-brand-blue" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-text-secondary/50" />
                      )}
                    </button>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* API Explorer & developer tools */}
        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Developer Access Keys</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-text-primary">Primary Live API Secret Token</label>
                <div className="relative flex items-center border border-borderColor rounded-lg overflow-hidden bg-surface/30">
                  <div className="pl-3 pr-2 py-2 flex items-center border-r border-borderColor bg-white shrink-0">
                    <Key className="w-3.5 h-3.5 text-text-secondary" />
                  </div>
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    readOnly
                    className="w-full text-xs font-mono bg-transparent text-brand-navy border-none focus:outline-none p-2.5 font-bold"
                  />
                  <div className="flex gap-1 pr-2 shrink-0">
                    <button
                      onClick={() => setShowKey(!showKey)}
                      className="p-1.5 hover:bg-white rounded border border-transparent hover:border-borderColor text-text-secondary hover:text-text-primary transition-all"
                    >
                      {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={handleRotateKey}
                      className="p-1.5 hover:bg-white rounded border border-transparent hover:border-borderColor text-text-secondary hover:text-text-primary transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-text-secondary/70">
                  Authorized write tokens allow programmatic share issuances and eligibility whitelisting. Treat with caution.
                </p>
              </div>

              {/* API logs sandbox terminal */}
              <div className="space-y-2 border-t border-borderColor pt-4">
                <div className="flex justify-between items-center select-none">
                  <span className="text-xs font-bold text-text-primary flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-brand-blue" /> Sandbox Live logs
                  </span>
                  <button
                    onClick={handleRefreshTerminal}
                    disabled={loadingLogs}
                    className="text-[10px] text-brand-blue hover:text-brand-navy font-bold flex items-center gap-1"
                  >
                    Refresh <RefreshCw className={`w-3 h-3 ${loadingLogs ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <div className="bg-brand-navy text-[#ECEFF4] font-mono text-[10px] p-3.5 rounded-lg space-y-1.5 min-h-[100px] border border-brand-navy/80 select-text">
                  <p className="text-brand-champagne/80 font-bold select-none"># cURL ledger endpoints</p>
                  <p className="text-white/90">curl -H "Authorization: Bearer {apiKey.slice(0, 10)}..." https://api.openreal.io/v1/ledger</p>
                  
                  <div className="space-y-1 pt-2 border-t border-white/10 text-white/70">
                    {apiLogs.map((log, idx) => (
                      <p key={idx}>{log}</p>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
