import React, { useState } from 'react';
import { useDemoState } from '../context/DemoState';
import { Card, CardHeader, CardContent, CardTitle } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/UI/Table';
import { CreditCard, Landmark, CheckCircle, Mail, User, ShieldCheck, BadgeAlert } from 'lucide-react';

export const ProfileBilling: React.FC = () => {
  const { currentTenant, addNotification } = useDemoState();
  const [showCheckout, setShowCheckout] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('Apex Corporate Admin');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Invoice list
  const [invoices, setInvoices] = useState([
    { id: 'INV-4011', date: 'Jul 01, 2026', amount: 1500, desc: 'Enterprise Platform Subscription', status: 'Paid' },
    { id: 'INV-3982', date: 'Jun 01, 2026', amount: 1500, desc: 'Enterprise Platform Subscription', status: 'Paid' },
    { id: 'INV-3829', date: 'May 01, 2026', amount: 1500, desc: 'Enterprise Platform Subscription', status: 'Paid' }
  ]);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = e.target.value
      .replace(/\D/g, '')
      .replace(/(.{4})/g, '$1 ')
      .trim()
      .slice(0, 19);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = e.target.value
      .replace(/\D/g, '')
      .replace(/(.{2})/, '$1/')
      .trim()
      .slice(0, 5);
    setCardExpiry(formatted);
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 3));
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (cardNumber.replace(/\s/g, '').length < 16) {
      setErrorMsg('Card number must be 16 digits.');
      return;
    }
    if (cardExpiry.length < 5) {
      setErrorMsg('Expiry date is invalid.');
      return;
    }
    if (cardCvc.length < 3) {
      setErrorMsg('CVC is invalid.');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutSuccess(true);
      
      // Add invoice
      const newInv = {
        id: `INV-${Math.floor(4000 + Math.random() * 999)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        amount: 2500,
        desc: 'Escrow Registry Depository Fund Top-Up',
        status: 'Paid'
      };
      setInvoices(prev => [newInv, ...prev]);

      addNotification('Payment Settled', `Stripe transaction cleared. Deposited $2,500.00 into escrow.`, 'finance');
    }, 2000);
  };

  return (
    <div className="space-y-6 select-none font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-5 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Profile & Billing Console
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Configure operator accounts, inspect platform subscription rates, and clear invoice logs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Profile Card */}
        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Operator Account Details</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4 font-semibold text-xs text-text-primary">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-navy flex items-center justify-center font-serif text-sm font-bold text-white shadow-sm">
                  OP
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-navy">Apex Organization Operator Desk</h4>
                  <p className="text-[10px] text-text-secondary">Console Role: Owner / Compliance Admin</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-borderColor/60 pt-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-text-secondary uppercase">Associated organization</span>
                  <p className="text-brand-navy">{currentTenant}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-text-secondary uppercase">Secure Corporate Email</span>
                  <p className="text-brand-navy">operator@openreal.io</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Billing subscription card */}
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Platform Pricing Plan</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[9px] bg-brand-navy/10 text-brand-navy px-2 py-0.5 rounded font-bold uppercase">
                    ACTIVE PLAN
                  </span>
                  <h3 className="text-base font-bold text-brand-navy mt-1">Enterprise Registry Premium</h3>
                  <p className="text-xs text-text-secondary font-medium">Full access to regulatory ledger, cap table wizard, whitelist APIs.</p>
                </div>
                <div className="text-right">
                  <h3 className="text-lg font-bold text-brand-navy font-mono">$1,500</h3>
                  <span className="text-[10px] text-text-secondary font-semibold">USD / Monthly</span>
                </div>
              </div>

              <div className="border-t border-borderColor pt-4 flex gap-3">
                <Button variant="outline" size="sm" onClick={() => setShowCheckout(true)}>
                  Top Up Escrow Fund
                </Button>
                <Button variant="primary" size="sm" disabled>
                  Manage Subscription
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoice list */}
        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Organization Invoices</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>INVOICE ID</TableHead>
                    <TableHead>DESCRIPTION</TableHead>
                    <TableHead>DATE</TableHead>
                    <TableHead className="text-right">AMOUNT</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="text-xs font-mono font-bold text-brand-navy">{inv.id}</TableCell>
                      <TableCell className="text-xs text-text-primary">{inv.desc}</TableCell>
                      <TableCell className="text-xs text-text-secondary">{inv.date}</TableCell>
                      <TableCell className="text-right text-xs font-mono font-bold text-brand-navy">
                        ${inv.amount.toLocaleString()}.00
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stripe Payment Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-brand-navy/15 backdrop-blur-[2px] flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-borderColor rounded-xl shadow-2xl max-w-sm w-full overflow-hidden">
            <div className="p-5 border-b border-borderColor bg-[#F8F9FA] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-brand-navy" />
                <h3 className="text-xs font-bold text-brand-navy uppercase tracking-wider">Stripe Secure Pay</h3>
              </div>
              <button
                onClick={() => {
                  setShowCheckout(false);
                  setCheckoutSuccess(false);
                }}
                className="text-text-secondary hover:text-text-primary font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {checkoutSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-brand-emerald" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-navy">Payment Completed</h4>
                  <p className="text-xs text-text-secondary mt-1.5">Escrow registry credited. Stripe payment receipt added to invoice logs.</p>
                </div>
                <div className="pt-2">
                  <Button variant="primary" size="sm" onClick={() => setShowCheckout(false)}>
                    Close Gateway
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePayment} className="p-5 space-y-4">
                {errorMsg && (
                  <div className="bg-brand-blue/5 border border-brand-blue/15 p-2.5 rounded-lg flex items-start gap-2.5 text-[10px] text-text-secondary leading-relaxed font-semibold">
                    <BadgeAlert className="w-4.5 h-4.5 text-brand-blue shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Amount */}
                <div className="bg-surface/50 border border-borderColor p-3 rounded-lg flex justify-between items-center text-xs font-bold">
                  <span className="text-text-secondary">Depository Escrow Top-up</span>
                  <span className="text-brand-navy">$2,500.00 USD</span>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                    required
                  />
                </div>

                {/* Card Number */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">Credit Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="block w-full text-xs border border-borderColor rounded-lg p-2.5 pl-9 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      required
                    />
                    <CreditCard className="w-4.5 h-4.5 text-text-secondary absolute left-3 top-3 shrink-0" />
                  </div>
                </div>

                {/* Expiry and CVC */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-text-primary">Expiration Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-text-primary">Security CVC</label>
                    <input
                      type="password"
                      placeholder="•••"
                      maxLength={3}
                      value={cardCvc}
                      onChange={handleCvcChange}
                      className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      required
                    />
                  </div>
                </div>

                <Button variant="primary" fullWidth size="md" disabled={isProcessing}>
                  {isProcessing ? 'Processing Transaction...' : 'Settle Payment ($2,500.00)'}
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
