import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ShieldAlert, ArrowRight } from 'lucide-react';
import { useDemoState } from '../context/DemoState';
import { Button } from '../components/UI/Button';

export const Login: React.FC = () => {
  const { setCurrentPage, addNotification } = useDemoState();
  const [email, setEmail] = useState('operator@openreal.io');
  const [password, setPassword] = useState('••••••••••••');
  const [step, setStep] = useState<'credentials' | 'mfa'>('credentials');
  const [mfaCode, setMfaCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('mfa');
    }, 800);
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addNotification('Operator Session Established', 'Access token loaded with compliance write privileges.', 'security');
      setCurrentPage('dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative font-sans select-none">
      
      {/* Background decoration grid */}
      <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-xl bg-brand-navy flex items-center justify-center shadow-md">
          <span className="text-white font-serif text-lg font-bold">O</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-brand-navy">
          OpenReal Ledger Console
        </h2>
        <p className="text-xs font-semibold text-text-secondary">
          Enter corporate credentials to access tenant registries
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 p-2">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-borderColor py-8 px-6 shadow-sm rounded-xl sm:px-10 space-y-6"
        >
          {step === 'credentials' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-text-primary tracking-tight">
                  Security Email Address
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-text-secondary/70" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 text-xs border border-borderColor rounded-lg focus:outline-none focus:border-brand-blue/40 text-text-primary font-medium"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-text-primary tracking-tight">
                  Passphrase Key
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-text-secondary/70" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-9 pr-3 py-2 text-xs border border-borderColor rounded-lg focus:outline-none focus:border-brand-blue/40 text-text-primary font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-bold">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    defaultChecked
                    className="rounded border-borderColor text-brand-navy focus:ring-0"
                  />
                  <label htmlFor="remember" className="text-text-secondary">Remember key</label>
                </div>
                <span className="text-brand-blue hover:text-brand-navy cursor-pointer">Recover Key?</span>
              </div>

              <Button variant="primary" fullWidth size="md" disabled={loading}>
                {loading ? 'Decrypting Key...' : 'Validate Credentials'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleMfaSubmit} className="space-y-5">
              <div className="bg-brand-blue/5 border border-brand-blue/10 p-3 rounded-lg flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <div className="text-[11px] leading-relaxed text-text-secondary font-medium">
                  <strong>Multi-Factor Active.</strong> organization protocols require dynamic token confirmation. We sent a code to your secure device.
                </div>
              </div>

              {/* MFA Code */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-text-primary tracking-tight">
                  6-Digit Verification Token
                </label>
                <input
                  type="text"
                  placeholder="e.g. 842911"
                  value={mfaCode}
                  maxLength={6}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                  className="block w-full text-center tracking-widest text-lg font-bold border border-borderColor py-2.5 rounded-lg focus:outline-none focus:border-brand-blue/40 text-text-primary"
                  required
                />
              </div>

              <Button variant="primary" fullWidth size="md" disabled={loading || mfaCode.length < 6}>
                {loading ? 'Authenticating...' : 'Authorize Session'}
              </Button>

              <button
                type="button"
                onClick={() => setStep('credentials')}
                className="w-full text-center text-xs font-bold text-text-secondary hover:text-text-primary"
              >
                Back to credentials
              </button>
            </form>
          )}
        </motion.div>
      </div>

      <div className="mt-8 text-center text-xs text-text-secondary/70">
        <p>Authorized access only. Transactions are logged in compliance with SEC Regulation D/S rules.</p>
      </div>
    </div>
  );
};
