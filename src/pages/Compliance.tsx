import React, { useState } from 'react';
import { useDemoState } from '../context/DemoState';
import { Card, CardHeader, CardContent, CardTitle } from '../components/UI/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/UI/Table';
import { Button } from '../components/UI/Button';
import { ShieldCheck, ShieldAlert, Globe, FileText, BadgeAlert, Plus, Trash2 } from 'lucide-react';

export const Compliance: React.FC = () => {
  const { investors, approveInvestorKYC, addNotification } = useDemoState();
  const [restrictedCountries, setRestrictedCountries] = useState([
    'Iran', 'North Korea', 'Syria', 'Cuba', 'Russia'
  ]);
  const [newCountry, setNewCountry] = useState('');

  // Pending investors list
  const pendingInvestors = investors.filter(i => i.kycStatus === 'Pending');

  const handleAddCountry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCountry) return;
    if (restrictedCountries.includes(newCountry)) {
      setNewCountry('');
      return;
    }

    setRestrictedCountries(prev => [...prev, newCountry]);
    addNotification('Restricted Country Added', `Compliance block added for jurisdiction: ${newCountry}.`, 'compliance');
    setNewCountry('');
  };

  const handleRemoveCountry = (country: string) => {
    setRestrictedCountries(prev => prev.filter(c => c !== country));
    addNotification('Restricted Country Removed', `Jurisdiction block cleared for: ${country}.`, 'compliance');
  };

  return (
    <div className="space-y-6 select-none font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-5 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Compliance Desk & Eligibility Engine
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Review onboarding KYC applications, manage jurisdiction blocklists, and audit corporate investor certificates.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Verification KYC queue */}
        <div className="lg:col-span-8 space-y-6">
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Onboarding Verification Queue</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {pendingInvestors.length === 0 ? (
                <div className="p-8 text-center text-xs text-text-secondary italic">
                  Verification queue is empty. All investor profiles whitelisted.
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>APPLICANT PROFILE</TableHead>
                      <TableHead>JURISDICTION</TableHead>
                      <TableHead>REQUIRED DOCUMENTS</TableHead>
                      <TableHead className="text-right">ACTION</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingInvestors.map((inv) => (
                      <TableRow key={inv.id}>
                        <TableCell>
                          <div>
                            <p className="text-xs font-bold text-brand-navy">{inv.name}</p>
                            <p className="text-[10px] text-text-secondary">{inv.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-text-primary">{inv.country}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-[10px] text-brand-blue font-bold">
                            <FileText className="w-3.5 h-3.5" />
                            <span>passport_scan.jpg</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => approveInvestorKYC(inv.id)}
                          >
                            Verify & Approve
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          {/* Document Depository list */}
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Global Registry Document Center</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
              {[
                { name: 'SEC Reg D Exemption Rule Filing.pdf', type: 'Regulatory Exemption', date: 'Jul 10, 2026' },
                { name: 'Depository Anchorage Custodian Agreement.pdf', type: 'depository agreement', date: 'Jul 09, 2026' },
                { name: 'Apex Capital Corp Cap Table Lockups.xlsx', type: 'Ledger Audit Export', date: 'Jul 08, 2026' }
              ].map((doc) => (
                <div key={doc.name} className="border border-borderColor/60 rounded-xl p-3 flex items-center justify-between hover:border-brand-blue/20 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-navy">{doc.name}</p>
                      <p className="text-[10px] text-text-secondary uppercase mt-0.5">{doc.type} • {doc.date}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-brand-blue font-bold hover:underline cursor-pointer select-none">
                    Download
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Restricted Jurisdictions */}
        <div className="lg:col-span-4 space-y-6">
          <Card>
            <CardHeader className="p-5 border-b border-borderColor bg-surface/20">
              <CardTitle>Jurisdictions Blocklist</CardTitle>
            </CardHeader>
            <CardContent className="p-5 space-y-4">
              <p className="text-[10px] text-text-secondary font-medium leading-relaxed">
                Whitelisting rules prevent share transfers and subscription orders from investors situated within the following countries.
              </p>

              {/* Add Country Form */}
              <form onSubmit={handleAddCountry} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add country code..."
                  value={newCountry}
                  onChange={(e) => setNewCountry(e.target.value)}
                  className="w-full text-xs border border-borderColor rounded-lg px-2.5 py-2 text-text-primary focus:outline-none focus:border-brand-blue/30"
                />
                <Button variant="primary" size="sm" type="submit" className="px-3">
                  <Plus className="w-4 h-4" />
                </Button>
              </form>

              {/* Country lists */}
              <div className="space-y-2 max-h-48 overflow-y-auto pt-1">
                {restrictedCountries.map((c) => (
                  <div key={c} className="bg-surface border border-borderColor p-2.5 rounded-lg flex items-center justify-between">
                    <span className="text-xs text-brand-navy font-semibold flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-text-secondary" /> {c}
                    </span>
                    <button
                      onClick={() => handleRemoveCountry(c)}
                      className="text-text-secondary hover:text-brand-blue p-1 rounded transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-brand-blue/5 border border-brand-blue/15 p-3 rounded-lg flex items-start gap-2.5 text-[9px] text-text-secondary leading-relaxed">
                <ShieldCheck className="w-4.5 h-4.5 text-brand-blue shrink-0 mt-0.5" />
                <span>
                  <strong>Automated Sync.</strong> Changes are synchronized with global regulatory ledgers within 4 seconds.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
