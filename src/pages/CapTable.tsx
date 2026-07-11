import React, { useState } from 'react';
import { useDemoState } from '../context/DemoState';
import { Card, CardHeader, CardContent, CardTitle } from '../components/UI/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/UI/Table';
import { Button } from '../components/UI/Button';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { ArrowUpDown, AlertCircle, ShieldCheck, RefreshCw, Layers } from 'lucide-react';

export const CapTable: React.FC = () => {
  const { assets, investors, transferShares, featureFlags } = useDemoState();
  const [selectedAssetId, setSelectedAssetId] = useState<string>(assets[0]?.id || '');
  
  // Modal states for secondary transfer
  const [showTransfer, setShowTransfer] = useState(false);
  const [senderId, setSenderId] = useState('');
  const [receiverId, setReceiverId] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [txError, setTxError] = useState('');
  const [txSuccess, setTxSuccess] = useState(false);

  const selectedAsset = assets.find(a => a.id === selectedAssetId);

  // Compute shareholders and percentages for selected asset
  const shareholders = investors
    .filter(inv => (inv.holdings[selectedAssetId] || 0) > 0)
    .map(inv => {
      const shares = inv.holdings[selectedAssetId] || 0;
      const pct = selectedAsset ? (shares / selectedAsset.tokenSupply) * 100 : 0;
      return {
        id: inv.id,
        name: inv.name,
        email: inv.email,
        shares,
        percentage: pct,
        value: selectedAsset ? shares * selectedAsset.tokenPrice : 0
      };
    })
    .sort((a, b) => b.shares - a.shares);

  const totalOutstanding = shareholders.reduce((sum, s) => sum + s.shares, 0);

  // Recharts Pie allocation
  const pieData = shareholders.map(s => ({
    name: s.name,
    value: s.shares
  }));

  const COLORS = ['#1B365D', '#4A6FA5', '#7A8B7A', '#6F9B88', '#D6C6A5'];

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTxError('');
    setTxSuccess(false);

    const qty = parseInt(transferAmount);
    if (isNaN(qty) || qty <= 0) {
      setTxError('Please enter a valid transfer amount.');
      return;
    }

    if (senderId === receiverId) {
      setTxError('Sender and receiver accounts must be different.');
      return;
    }

    const result = transferShares(selectedAssetId, senderId, receiverId, qty);
    if (!result.success) {
      setTxError(result.error || 'Transaction failed compliance verification.');
      return;
    }

    setTxSuccess(true);
    setTransferAmount('');
  };

  return (
    <div className="space-y-6 select-none font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-5 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Registry Cap Table Management
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Audit digital equity ownership registers, settle peer-to-peer secondary transfers, and track cap distribution.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          {/* Asset Switcher select */}
          <select
            value={selectedAssetId}
            onChange={(e) => {
              setSelectedAssetId(e.target.value);
              setTxSuccess(false);
              setTxError('');
            }}
            className="text-xs border border-borderColor rounded-lg px-3 py-2 bg-white text-text-primary font-bold focus:outline-none"
          >
            {assets.map(a => (
              <option key={a.id} value={a.id}>{a.ticker} - {a.name}</option>
            ))}
          </select>

          <Button variant="primary" size="sm" onClick={() => {
            setShowTransfer(true);
            setTxSuccess(false);
            setTxError('');
          }} className="flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5" /> Transfer Shares
          </Button>
        </div>
      </div>

      {selectedAsset && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Cap Table Breakdown */}
          <div className="lg:col-span-8 bg-white border border-borderColor rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="p-4 border-b border-borderColor bg-surface/20 flex items-center justify-between">
              <span className="text-xs font-bold text-brand-navy uppercase tracking-wider">Shareholders Registry ledger</span>
              <span className="text-[10px] text-text-secondary/70 font-mono">Contract: {selectedAsset.ticker}_DEPLOY_HASH</span>
            </div>

            {shareholders.length === 0 ? (
              <div className="p-10 text-center text-text-secondary">
                No shareholder balances registered for this asset.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SHAREHOLDER NAME</TableHead>
                    <TableHead className="text-right">SHARES OWNED</TableHead>
                    <TableHead className="text-right">CAP PERCENTAGE</TableHead>
                    <TableHead className="text-right">USD VALUE</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {shareholders.map((s, idx) => (
                    <TableRow key={s.id}>
                      <TableCell>
                        <div>
                          <p className="text-xs font-bold text-brand-navy">{s.name}</p>
                          <p className="text-[10px] text-text-secondary">{s.email}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-xs font-mono">{s.shares.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-xs font-mono font-bold text-brand-blue">
                        {s.percentage.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-right text-xs font-mono font-bold">
                        ${s.value.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Totals */}
                  <TableRow className="bg-surface/50 font-bold">
                    <TableCell className="font-bold text-brand-navy">Total Outstanding Register</TableCell>
                    <TableCell className="text-right text-xs font-mono">{totalOutstanding.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-xs font-mono text-brand-blue">
                      {((totalOutstanding / selectedAsset.tokenSupply) * 100).toFixed(0)}%
                    </TableCell>
                    <TableCell className="text-right text-xs font-mono font-bold">
                      ${(totalOutstanding * selectedAsset.tokenPrice).toLocaleString()}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            )}
          </div>

          {/* Allocation Circle Visualizer */}
          <div className="lg:col-span-4 bg-white border border-borderColor rounded-xl p-5 flex flex-col justify-between">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-brand-navy">Share Cap Allocation</h3>
              <p className="text-[10px] text-text-secondary font-medium">Visual balance of ownership</p>
            </div>

            {shareholders.length === 0 ? (
              <div className="h-[200px] flex items-center justify-center text-xs text-text-secondary">
                No active distribution
              </div>
            ) : (
              <>
                <div className="h-[200px] flex items-center justify-center relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center metrics */}
                  <div className="absolute text-center">
                    <span className="text-[9px] uppercase tracking-wider text-text-secondary font-bold">SHAREHOLDERS</span>
                    <p className="text-base font-bold text-brand-navy">{shareholders.length}</p>
                  </div>
                </div>

                {/* Legend list */}
                <div className="space-y-2 text-[10px] font-semibold text-text-secondary pt-3 border-t border-borderColor/60">
                  {shareholders.map((s, idx) => (
                    <div key={s.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                        <span className="truncate max-w-[120px]">{s.name}</span>
                      </div>
                      <span className="font-mono text-brand-navy">{s.percentage.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Share Transfer Dialog Modal */}
      {showTransfer && selectedAsset && (
        <div className="fixed inset-0 bg-brand-navy/15 backdrop-blur-[2px] flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-borderColor rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-5 border-b border-borderColor bg-surface/40 flex items-center justify-between">
              <div>
                <span className="text-[9px] bg-brand-navy/10 text-brand-navy px-2 py-0.5 rounded font-bold uppercase">
                  Depository Settlement Desk
                </span>
                <h3 className="text-sm font-bold text-brand-navy mt-1">Secondary Transfer: {selectedAsset.ticker}</h3>
              </div>
              <button
                onClick={() => setShowTransfer(false)}
                className="text-text-secondary hover:text-text-primary font-bold text-xs"
              >
                ✕
              </button>
            </div>

            {txSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 mx-auto flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-brand-emerald" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-navy">Regulatory Settlement Cleared</h4>
                  <p className="text-xs text-text-secondary mt-1.5">Shares settled in depository registers. Compliance verification has cleared this trade.</p>
                </div>
                <div className="pt-2">
                  <Button variant="primary" size="sm" onClick={() => setShowTransfer(false)}>
                    Close Desk
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleTransferSubmit} className="p-5 space-y-4">
                {txError && (
                  <div className="bg-brand-blue/5 border border-brand-blue/15 p-3 rounded-lg flex items-start gap-2.5 text-[10px] text-text-secondary leading-relaxed font-semibold">
                    <AlertCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>{txError}</span>
                  </div>
                )}

                {/* Sender Select */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">
                    Sender Account (Issuer / Shareholder)
                  </label>
                  <select
                    value={senderId}
                    onChange={(e) => setSenderId(e.target.value)}
                    className="block w-full text-xs border border-borderColor rounded-lg p-2.5 bg-white font-medium text-text-primary focus:outline-none"
                    required
                  >
                    <option value="">Select sender registry...</option>
                    {investors.filter(i => (i.holdings[selectedAssetId] || 0) > 0).map(inv => (
                      <option key={inv.id} value={inv.id}>
                        {inv.name} (Available: {(inv.holdings[selectedAssetId] || 0).toLocaleString()} units)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Recipient Select */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">
                    Recipient Account
                  </label>
                  <select
                    value={receiverId}
                    onChange={(e) => setReceiverId(e.target.value)}
                    className="block w-full text-xs border border-borderColor rounded-lg p-2.5 bg-white font-medium text-text-primary focus:outline-none"
                    required
                  >
                    <option value="">Select recipient...</option>
                    {investors.map(inv => (
                      <option key={inv.id} value={inv.id}>
                        {inv.name} ({inv.kycStatus === 'Approved' ? 'Accredited' : 'KYC Pending'})
                      </option>
                    ))}
                  </select>
                  {featureFlags.eligibilityCheck && (
                    <p className="text-[9px] text-brand-blue font-bold">
                      ℹ️ Rule whitelist check active. Recipient must be KYC accredited.
                    </p>
                  )}
                </div>

                {/* Amount */}
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-text-primary">
                    Amount of Shares to Transfer
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 1000"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                    required
                  />
                </div>

                <div className="border-t border-borderColor pt-4 flex justify-end gap-3">
                  <Button type="button" variant="outline" size="sm" onClick={() => setShowTransfer(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    Execute Trade Settlement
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
