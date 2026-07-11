import React, { useState } from 'react';
import { useDemoState } from '../context/DemoState';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardContent, CardTitle } from '../components/UI/Card';
import { ShieldCheck, Cpu, Plus, Coins, BadgeAlert, Landmark } from 'lucide-react';

export const Opportunities: React.FC = () => {
  const { assets, investors, addTransaction, setInvestors, setAssets, addNotification } = useDemoState();
  const [selectedAsset, setSelectedAsset] = useState<typeof assets[0] | null>(null);
  const [investorId, setInvestorId] = useState('');
  const [subscriptionAmount, setSubscriptionAmount] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  // Filters whitelisted accredited investors
  const eligibleInvestors = investors.filter(inv => inv.kycStatus === 'Approved');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccess(false);

    if (!selectedAsset) return;
    const qty = parseInt(subscriptionAmount);
    if (isNaN(qty) || qty <= 0) {
      setErrorMsg('Enter a valid subscription amount.');
      return;
    }

    if (qty * selectedAsset.tokenPrice < selectedAsset.minimumInvestment) {
      setErrorMsg(`Error: Commitment is below asset minimum investment of $${selectedAsset.minimumInvestment.toLocaleString()}.`);
      return;
    }

    if (qty > selectedAsset.availableSupply) {
      setErrorMsg(`Error: Insufficient token allocation available. Max pool available is ${selectedAsset.availableSupply.toLocaleString()} tokens.`);
      return;
    }

    const selectedInv = investors.find(i => i.id === investorId);
    if (!selectedInv) {
      setErrorMsg('Please select a valid, whitelisted investor account.');
      return;
    }

    // Process subscription
    setInvestors(prev => prev.map(inv => {
      if (inv.id === investorId) {
        const updatedHoldings = { ...inv.holdings };
        updatedHoldings[selectedAsset.id] = (updatedHoldings[selectedAsset.id] || 0) + qty;
        
        const newTotalInvested = Object.entries(updatedHoldings).reduce((sum, [aId, amt]) => {
          const matchingAsset = assets.find(a => a.id === aId);
          return sum + (amt * (matchingAsset?.tokenPrice || 100));
        }, 0);

        return { ...inv, holdings: updatedHoldings, totalInvested: newTotalInvested };
      }
      return inv;
    }));

    // Update asset available supply
    setAssets(prev => prev.map(as => {
      if (as.id === selectedAsset.id) {
        const nextAvail = as.availableSupply - qty;
        return {
          ...as,
          availableSupply: nextAvail,
          status: nextAvail === 0 ? 'Fully Subscribed' : as.status,
          investorsCount: as.investorsCount + 1
        };
      }
      return as;
    }));

    // Record Ledger Transaction
    addTransaction({
      assetId: selectedAsset.id,
      assetName: selectedAsset.name,
      assetTicker: selectedAsset.ticker,
      type: 'Subscription',
      receiverId: selectedInv.id,
      receiverName: selectedInv.name,
      units: qty,
      value: qty * selectedAsset.tokenPrice
    });

    addNotification(
      'Ledger Subscription Confirmed',
      `Registered subscription order of ${qty.toLocaleString()} units for ${selectedInv.name}.`,
      'registry'
    );

    setSuccess(true);
    setSubscriptionAmount('');
  };

  return (
    <div className="space-y-6 select-none font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-5 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Asset Opportunities Marketplace
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Browse and manage tokenized equity, debt, real estate, and venture capital smart registries.
          </p>
        </div>
      </div>

      {/* Grid of opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assets.map((asset) => {
          const percentSubscribed = ((asset.tokenSupply - asset.availableSupply) / asset.tokenSupply) * 100;

          return (
            <Card key={asset.id} className="flex flex-col justify-between h-full">
              <CardHeader className="p-5 border-b border-borderColor flex items-center justify-between bg-surface/20">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] border border-borderColor bg-white px-2 py-0.5 rounded font-mono font-bold text-brand-navy shadow-sm">
                    {asset.ticker}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    asset.type === 'Equity' ? 'bg-brand-blue/10 text-brand-blue' :
                    asset.type === 'Real Estate' ? 'bg-brand-sage/10 text-brand-sage' :
                    asset.type === 'Debt' ? 'bg-brand-navy/10 text-brand-navy' :
                    'bg-brand-emerald/10 text-brand-emerald'
                  }`}>
                    {asset.type}
                  </span>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                  asset.status === 'Active' ? 'bg-brand-emerald/15 text-brand-emerald' : 'bg-text-secondary/15 text-text-secondary'
                }`}>
                  {asset.status.toUpperCase()}
                </span>
              </CardHeader>

              <CardContent className="p-5 space-y-4 flex-1">
                <div>
                  <h3 className="text-base font-bold text-brand-navy">{asset.name}</h3>
                  <p className="text-xs text-text-secondary/90 mt-1 leading-relaxed line-clamp-3">{asset.description}</p>
                </div>

                {/* Key metadata grid */}
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold border-y border-borderColor/60 py-3">
                  <div>
                    <span className="text-[10px] text-text-secondary/70 uppercase">Total Valuation</span>
                    <p className="text-text-primary mt-0.5">${asset.totalValuation.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-secondary/70 uppercase">Price per Unit</span>
                    <p className="text-text-primary mt-0.5">${asset.tokenPrice.toFixed(2)} USD</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-secondary/70 uppercase">Minimum Investment</span>
                    <p className="text-text-primary mt-0.5">${asset.minimumInvestment.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-text-secondary/70 uppercase">depository custodian</span>
                    <p className="text-text-primary mt-0.5 flex items-center gap-1">
                      <Landmark className="w-3.5 h-3.5 text-text-secondary shrink-0" />
                      <span className="truncate">{asset.custodian}</span>
                    </p>
                  </div>
                </div>

                {/* Subscription progress bar */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-[10px] font-bold text-text-secondary">
                    <span>Ledger Allocation Pool</span>
                    <span>{percentSubscribed.toFixed(0)}% Subscribed</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-navy transition-all duration-500"
                      style={{ width: `${percentSubscribed}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-text-secondary/70">
                    <span>Available: {asset.availableSupply.toLocaleString()} tokens</span>
                    <span>Total supply: {asset.tokenSupply.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>

              {/* Card Footer action */}
              <div className="p-4 bg-surface/30 border-t border-borderColor flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10px] text-text-secondary font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-emerald shrink-0" />
                  <span className="truncate">{asset.complianceRule}</span>
                </div>
                <Button
                  variant={asset.status === 'Active' ? 'primary' : 'outline'}
                  size="sm"
                  disabled={asset.status !== 'Active'}
                  onClick={() => {
                    setSelectedAsset(asset);
                    setSuccess(false);
                    setErrorMsg('');
                  }}
                >
                  {asset.status === 'Active' ? 'Direct Allocate' : 'Subscribed'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Subscription Drawer Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-brand-navy/15 backdrop-blur-[2px] flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-borderColor rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-5 border-b border-borderColor bg-surface/40 flex items-center justify-between">
              <div>
                <span className="text-[9px] bg-brand-navy/10 text-brand-navy px-2 py-0.5 rounded font-bold uppercase">
                  Operator Allocation Desk
                </span>
                <h3 className="text-sm font-bold text-brand-navy mt-1">Allocate {selectedAsset.ticker} Shares</h3>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
                className="text-text-secondary hover:text-text-primary font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {success ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 mx-auto flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-brand-emerald" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-navy">Registry Subscription Verified</h4>
                  <p className="text-xs text-text-secondary mt-1.5">Shares issued, compliance checked, and transaction recorded in the audit log.</p>
                </div>
                <div className="pt-2">
                  <Button variant="primary" size="sm" onClick={() => setSelectedAsset(null)}>
                    Return to Marketplace
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="p-5 space-y-4">
                {errorMsg && (
                  <div className="bg-brand-blue/5 border border-brand-blue/10 p-3 rounded-lg flex items-start gap-2 text-[10px] text-text-secondary font-medium leading-relaxed">
                    <BadgeAlert className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Whitelisted Investor Select */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">
                    Select Whitelisted Investor Recipient
                  </label>
                  <select
                    value={investorId}
                    onChange={(e) => setInvestorId(e.target.value)}
                    className="block w-full text-xs border border-borderColor rounded-lg p-2.5 bg-white font-medium text-text-primary focus:outline-none focus:border-brand-blue/30"
                    required
                  >
                    <option value="">Choose a whitelisted account...</option>
                    {eligibleInvestors.map(inv => (
                      <option key={inv.id} value={inv.id}>
                        {inv.name} ({inv.country} - {inv.investorType})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Token quantity */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">
                    Number of Allocation Units
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={subscriptionAmount}
                    onChange={(e) => setSubscriptionAmount(e.target.value)}
                    className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                    required
                  />
                  <p className="text-[10px] text-text-secondary/70">
                    Each unit valued at ${selectedAsset.tokenPrice.toFixed(2)} USD. Total cost: $
                    {((parseFloat(subscriptionAmount) || 0) * selectedAsset.tokenPrice).toLocaleString()} USD.
                  </p>
                </div>

                <div className="border-t border-borderColor pt-4 flex justify-end gap-3">
                  <Button type="button" variant="outline" size="sm" onClick={() => setSelectedAsset(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Confirm Allocation
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
