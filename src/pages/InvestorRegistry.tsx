import React, { useState } from 'react';
import { useDemoState } from '../context/DemoState';
import { Button } from '../components/UI/Button';
import { Card, CardHeader, CardContent, CardTitle } from '../components/UI/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/UI/Table';
import { ShieldCheck, Mail, Globe, Sparkles, UserCheck, ShieldAlert, Award, FileText } from 'lucide-react';

export const InvestorRegistry: React.FC = () => {
  const { investors, assets, approveInvestorKYC } = useDemoState();
  const [selectedInvestorId, setSelectedInvestorId] = useState<string | null>(null);

  const selectedInvestor = investors.find(i => i.id === selectedInvestorId);

  return (
    <div className="space-y-6 select-none font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-5 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Shareholder Ledger & Investor Registry
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Audit regulatory profile accounts, lock-up schedules, and whitelists for KYC compliance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Shareholders Table */}
        <div className={`bg-white border border-borderColor rounded-xl overflow-hidden flex flex-col justify-between ${
          selectedInvestorId ? 'lg:col-span-8' : 'lg:col-span-12'
        }`}>
          <div className="p-4 border-b border-borderColor bg-surface/20">
            <h3 className="text-xs font-bold text-brand-navy uppercase tracking-wider">Registered Capital Partners</h3>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>INVESTOR NAME</TableHead>
                <TableHead>CLASSIFICATION</TableHead>
                <TableHead>JURISDICTION</TableHead>
                <TableHead>KYC STATUS</TableHead>
                <TableHead className="text-right">TOTAL CAPITAL</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {investors.map((inv) => (
                <TableRow
                  key={inv.id}
                  onClick={() => setSelectedInvestorId(inv.id)}
                  className={`cursor-pointer transition-colors ${
                    selectedInvestorId === inv.id ? 'bg-brand-blue/5' : ''
                  }`}
                >
                  <TableCell>
                    <div>
                      <p className="text-xs font-bold text-brand-navy">{inv.name}</p>
                      <p className="text-[10px] text-text-secondary flex items-center gap-1 mt-0.5">
                        <Mail className="w-3.5 h-3.5 text-text-secondary/70 shrink-0" />
                        {inv.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-[10px] border border-borderColor bg-surface/60 px-1.5 py-0.5 rounded font-mono font-semibold text-brand-navy">
                      {inv.investorType}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-xs text-text-primary flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-text-secondary shrink-0" />
                      {inv.country}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      inv.kycStatus === 'Approved' ? 'bg-brand-emerald/15 text-brand-emerald' :
                      inv.kycStatus === 'Pending' ? 'bg-brand-blue/15 text-brand-blue' :
                      'bg-text-secondary/15 text-text-secondary'
                    }`}>
                      {inv.kycStatus}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-xs font-mono font-bold text-brand-navy">
                    ${inv.totalInvested.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Selected Investor Profile Panel */}
        {selectedInvestor && (
          <div className="lg:col-span-4 space-y-6">
            <Card>
              <CardHeader className="p-5 border-b border-borderColor bg-surface/40 flex items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-text-secondary font-bold">Ledger Account</span>
                  <h3 className="text-sm font-bold text-brand-navy mt-0.5">Shareholder Detail</h3>
                </div>
                <button
                  onClick={() => setSelectedInvestorId(null)}
                  className="text-text-secondary hover:text-text-primary font-bold text-xs"
                >
                  ✕
                </button>
              </CardHeader>
              <CardContent className="p-5 space-y-5 text-xs font-semibold">
                
                {/* Profile summary */}
                <div className="space-y-2 border-b border-borderColor pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-navy/10 flex items-center justify-center text-sm font-bold text-brand-navy">
                      {selectedInvestor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-brand-navy">{selectedInvestor.name}</h4>
                      <p className="text-[10px] text-text-secondary">{selectedInvestor.email}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                      <span className="text-[10px] text-text-secondary/70 uppercase">Country</span>
                      <p className="text-text-primary mt-0.5">{selectedInvestor.country}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-secondary/70 uppercase">type</span>
                      <p className="text-text-primary mt-0.5">{selectedInvestor.investorType}</p>
                    </div>
                  </div>
                </div>

                {/* Account Holdings details */}
                <div className="space-y-2 border-b border-borderColor pb-4">
                  <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider">Asset Holdings</h4>
                  {Object.keys(selectedInvestor.holdings).length === 0 ? (
                    <p className="text-xs text-text-secondary/70 italic">No asset tokens held.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {Object.entries(selectedInvestor.holdings).map(([assetId, qty]) => {
                        const asset = assets.find(a => a.id === assetId);
                        if (!asset) return null;
                        return (
                          <div key={assetId} className="flex justify-between items-center border border-borderColor/40 bg-surface/30 p-2.5 rounded-lg">
                            <div>
                              <p className="text-xs font-bold text-brand-navy">{asset.ticker}</p>
                              <p className="text-[10px] text-text-secondary">{asset.name}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-bold font-mono text-text-primary">{qty.toLocaleString()} units</p>
                              <p className="text-[10px] text-text-secondary/70 font-mono">${(qty * asset.tokenPrice).toLocaleString()}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Operator Actions - KYC Approval */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-brand-navy uppercase tracking-wider">Compliance Review</h4>
                  {selectedInvestor.kycStatus === 'Pending' ? (
                    <div className="bg-brand-blue/5 border border-brand-blue/15 p-3 rounded-lg space-y-3">
                      <div className="flex gap-2">
                        <ShieldAlert className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                        <div className="text-[10px] text-text-secondary font-medium leading-relaxed">
                          <strong>Pending KYC validation.</strong> SEC qualification records require verify check. Inspect the provided passport scan.
                        </div>
                      </div>
                      <div className="border border-borderColor bg-white p-2 rounded flex items-center justify-between text-[10px]">
                        <span className="font-semibold flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-text-secondary" /> passport_id_kyc.pdf
                        </span>
                        <span className="text-brand-blue font-bold cursor-pointer">Preview</span>
                      </div>
                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        onClick={() => approveInvestorKYC(selectedInvestor.id)}
                        className="flex items-center justify-center gap-1.5"
                      >
                        <UserCheck className="w-3.5 h-3.5" /> Approve Shareholder KYC
                      </Button>
                    </div>
                  ) : selectedInvestor.kycStatus === 'Approved' ? (
                    <div className="bg-brand-emerald/5 border border-brand-emerald/15 p-3 rounded-lg flex items-start gap-2.5 text-[10px] text-text-secondary font-medium leading-relaxed">
                      <ShieldCheck className="w-4.5 h-4.5 text-brand-emerald shrink-0 mt-0.5" />
                      <span>
                        <strong>Whitelisted account.</strong> Account cleared for secondary market share subscription and peer-to-peer registry transfers.
                      </span>
                    </div>
                  ) : (
                    <div className="bg-surface border border-borderColor p-3 rounded-lg text-[10px] text-text-secondary italic">
                      Investor has not initialized verification onboarding.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
