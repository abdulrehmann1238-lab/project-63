import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useDemoState } from '../context/DemoState';
import { Button } from '../components/UI/Button';
import { Card, CardContent } from '../components/UI/Card';
import { 
  Check, FileText, Settings, ShieldCheck, Coins, Landmark, 
  Sparkles, CheckCircle2, ArrowRight, ArrowLeft, RefreshCw
} from 'lucide-react';

export const CreateOpportunity: React.FC = () => {
  const { assets, setAssets, addNotification, wizardDraft, setWizardDraft } = useDemoState();
  const [currentStep, setCurrentStep] = useState(wizardDraft.currentStep || 0);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form local state synced with global draft
  const [name, setName] = useState(wizardDraft.name || '');
  const [ticker, setTicker] = useState(wizardDraft.ticker || '');
  const [type, setType] = useState<any>(wizardDraft.type || 'Equity');
  const [totalValuation, setTotalValuation] = useState(wizardDraft.totalValuation || '');
  const [tokenSupply, setTokenSupply] = useState(wizardDraft.tokenSupply || '');
  const [tokenPrice, setTokenPrice] = useState(wizardDraft.tokenPrice || 100);
  const [minimumInvestment, setMinimumInvestment] = useState(wizardDraft.minimumInvestment || 25000);
  const [complianceRule, setComplianceRule] = useState(wizardDraft.complianceRule || 'Rule 506(c) - Accredited QIBs Only');
  const [custodian, setCustodian] = useState(wizardDraft.custodian || 'Anchorage Digital Trust');
  const [draftSaved, setDraftSaved] = useState(false);

  const steps = [
    { title: 'Asset Details', icon: FileText },
    { title: 'Token Supply', icon: Coins },
    { title: 'Pricing & Tiers', icon: Settings },
    { title: 'Compliance Layer', icon: ShieldCheck },
    { title: 'Custody Depository', icon: Landmark },
    { title: 'Review & Issue', icon: Sparkles }
  ];

  const handleSaveDraft = () => {
    setWizardDraft({
      currentStep,
      name,
      ticker,
      type,
      totalValuation: Number(totalValuation),
      tokenSupply: Number(tokenSupply),
      tokenPrice,
      minimumInvestment,
      complianceRule,
      custodian
    });
    setDraftSaved(true);
    addNotification('Asset Draft Synced', `Draft tokenized asset "${name || 'Unnamed'}" saved to registry state.`, 'info');
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // Add the new asset to the registry
      const newAsset = {
        id: `asset-${Date.now()}`,
        name: name || 'Custom Token Asset',
        ticker: ticker.toUpperCase() || 'CUSTOM-TOK',
        type: type,
        description: `Regulated smart-contract registry representation for ${name}. Settled instantly under compliance rule.`,
        totalValuation: Number(totalValuation) || 10000000,
        tokenSupply: Number(tokenSupply) || 100000,
        availableSupply: Number(tokenSupply) || 100000,
        tokenPrice: Number(tokenPrice),
        minimumInvestment: Number(minimumInvestment),
        complianceRule: complianceRule,
        custodian: custodian,
        status: 'Active' as const,
        investorsCount: 0
      };

      setAssets(prev => [newAsset, ...prev]);

      addNotification(
        'Asset Tokenized & Registered',
        `Successfully registered asset ${newAsset.ticker} under smart contract depository.`,
        'compliance'
      );

      // Trigger high-end celebration
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#1B365D', '#4A6FA5', '#7A8B7A', '#D6C6A5', '#6F9B88']
      });

      // Reset wizard draft
      setWizardDraft({});
    }, 1800);
  };

  return (
    <div className="space-y-6 select-none font-sans max-w-3xl mx-auto w-full">
      
      {/* Wizard Header details */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-borderColor pb-4 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
            Asset Tokenization Wizard
          </h1>
          <p className="text-xs md:text-sm font-semibold text-text-secondary mt-1">
            Configure, validate, and issue regulated private security tokens on our unified depository registry.
          </p>
        </div>
        {!success && (
          <Button variant="outline" size="sm" onClick={handleSaveDraft} className="flex items-center gap-1.5 shrink-0">
            <RefreshCw className="w-3.5 h-3.5" />
            {draftSaved ? 'Draft Saved' : 'Save Draft'}
          </Button>
        )}
      </div>

      {/* Progress timeline bar */}
      {!success && (
        <div className="grid grid-cols-6 gap-2">
          {steps.map((step, idx) => {
            const isCompleted = currentStep > idx;
            const isActive = currentStep === idx;
            const StepIcon = step.icon;

            return (
              <div key={idx} className="space-y-2 text-center">
                <div className={`w-8 h-8 rounded-lg mx-auto flex items-center justify-center border transition-all duration-300 ${
                  isCompleted ? 'bg-brand-navy border-brand-navy text-white' :
                  isActive ? 'bg-brand-blue/10 border-brand-blue text-brand-blue shadow-sm' :
                  'bg-white border-borderColor text-text-secondary'
                }`}>
                  {isCompleted ? <Check className="w-4 h-4" /> : <StepIcon className="w-4 h-4" />}
                </div>
                <p className={`hidden md:block text-[9px] font-bold uppercase tracking-tight ${
                  isActive ? 'text-brand-blue' : 'text-text-secondary/70'
                }`}>
                  {step.title}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Main wizard workspace */}
      <Card>
        <CardContent className="p-6 md:p-8">
          {success ? (
            <div className="text-center py-10 space-y-6">
              <div className="w-16 h-16 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-brand-emerald" />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-bold text-brand-navy">Registry Smart Offering Issued</h2>
                <p className="text-xs text-text-secondary max-w-md mx-auto">
                  Asset smart contract successfully registered, validated against global restriction lists, and pushed to active marketplace ledger.
                </p>
              </div>
              
              <div className="border border-borderColor/60 rounded-xl bg-surface/30 p-4 max-w-md mx-auto grid grid-cols-2 text-left text-xs font-semibold gap-3">
                <div>
                  <span className="text-[10px] text-text-secondary uppercase">Asset Name</span>
                  <p className="text-brand-navy">{name}</p>
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase">ticker</span>
                  <p className="text-brand-navy">{ticker.toUpperCase()}</p>
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase">Total Supply</span>
                  <p className="text-brand-navy">{Number(tokenSupply).toLocaleString()} tokens</p>
                </div>
                <div>
                  <span className="text-[10px] text-text-secondary uppercase">Exemption Rule</span>
                  <p className="text-brand-navy">{complianceRule}</p>
                </div>
              </div>

              <div className="pt-4 flex justify-center gap-4">
                <Button variant="outline" size="md" onClick={() => {
                  setSuccess(false);
                  setCurrentStep(0);
                  setName('');
                  setTicker('');
                  setTotalValuation('');
                  setTokenSupply('');
                }}>
                  Tokenize Another Asset
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Form Steps Switcher */}
              {currentStep === 0 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-brand-navy">Step 1: Core Asset Information</h3>
                  <p className="text-xs text-text-secondary">Input details of security offering and asset class mapping.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Offering Legal Entity Name</label>
                      <input
                        type="text"
                        placeholder="e.g. SpaceX Secondary Holdings"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Security Ticker Ticker</label>
                      <input
                        type="text"
                        placeholder="e.g. SPACEX-N"
                        value={ticker}
                        onChange={(e) => setTicker(e.target.value)}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Asset Classification Type</label>
                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 bg-white text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      >
                        <option value="Equity">Private Secondary Equity</option>
                        <option value="Venture Capital">Venture LP Interest</option>
                        <option value="Real Estate">Fractional Real Estate Note</option>
                        <option value="Debt">Structured Secured Debt</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-brand-navy">Step 2: Token Supply & Fractionals</h3>
                  <p className="text-xs text-text-secondary">Determine the supply limits and token decimals of the ledger representation.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Total Authorized Share Supply</label>
                      <input
                        type="number"
                        placeholder="e.g. 1000000"
                        value={tokenSupply}
                        onChange={(e) => setTokenSupply(e.target.value)}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Decimals Representation</label>
                      <select
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 bg-white text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                        disabled
                      >
                        <option>0 (No Fractional Tokens)</option>
                        <option>2 (Cents representation)</option>
                        <option>18 (Standard ERC-20 utility)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-brand-navy">Step 3: Asset Pricing & Tiers</h3>
                  <p className="text-xs text-text-secondary">Define initial offering evaluation, minimum investor commitment levels, and currency.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Aggregate Valuation (USD)</label>
                      <input
                        type="number"
                        placeholder="e.g. 50000000"
                        value={totalValuation}
                        onChange={(e) => setTotalValuation(e.target.value)}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Token Value Per Unit</label>
                      <input
                        type="number"
                        value={tokenPrice}
                        onChange={(e) => setTokenPrice(Number(e.target.value))}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-primary">Minimum Investment commitment</label>
                      <input
                        type="number"
                        value={minimumInvestment}
                        onChange={(e) => setMinimumInvestment(Number(e.target.value))}
                        className="block w-full text-xs border border-borderColor rounded-lg p-2.5 text-text-primary font-medium focus:outline-none focus:border-brand-blue/30"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-brand-navy">Step 4: Compliance Exemption Rules</h3>
                  <p className="text-xs text-text-secondary">Select validation policies to prevent unauthorized share transfers in jurisdictions.</p>
                  
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-text-primary">Regulatory Rule Whitelist Exemption</label>
                    <div className="space-y-2">
                      {[
                        'Rule 506(c) - Accredited QIBs Only',
                        'Regulation S - International Non-US Investors Only',
                        'Regulation D Rule 506(b) - 35 Non-Accredited Cap Limit',
                        'Rule 144 - Secondary Restrictions Applied'
                      ].map((ruleOption) => (
                        <div
                          key={ruleOption}
                          onClick={() => setComplianceRule(ruleOption)}
                          className={`border rounded-lg p-3 flex items-center justify-between cursor-pointer transition-all ${
                            complianceRule === ruleOption
                              ? 'border-brand-blue bg-brand-blue/5'
                              : 'border-borderColor hover:border-brand-blue/20'
                          }`}
                        >
                          <span className="text-xs font-semibold text-text-primary">{ruleOption}</span>
                          {complianceRule === ruleOption && <CheckCircle2 className="w-4.5 h-4.5 text-brand-blue" />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-brand-navy">Step 5: Depository Custody Provider</h3>
                  <p className="text-xs text-text-secondary">Link smart contract pools with regulated private securities depository trust institutions.</p>
                  
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-text-primary">Depository Partner Trust</label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { name: 'Anchorage Digital Trust', type: 'Qualified Custodian' },
                        { name: 'Kingdom Trust Company', type: 'Special Purpose Depository' },
                        { name: 'Fidelity Digital Asset Desk', type: 'Custodian Trust' },
                        { name: 'Apex Registry Depository', type: 'Self-Custody Ledger pool' }
                      ].map((cust) => (
                        <div
                          key={cust.name}
                          onClick={() => setCustodian(cust.name)}
                          className={`border rounded-lg p-3.5 space-y-1 cursor-pointer transition-all ${
                            custodian === cust.name
                              ? 'border-brand-blue bg-brand-blue/5'
                              : 'border-borderColor hover:border-brand-blue/20'
                          }`}
                        >
                          <p className="text-xs font-bold text-text-primary">{cust.name}</p>
                          <p className="text-[10px] text-text-secondary">{cust.type}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-brand-navy">Step 6: Review Token Registry</h3>
                  <p className="text-xs text-text-secondary">Verify smart offering contract deployment properties. Action cannot be undone.</p>
                  
                  <div className="border border-borderColor/60 rounded-xl bg-surface/30 p-5 space-y-4 text-xs font-semibold">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">Asset Name</span>
                        <p className="text-brand-navy">{name || 'N/A'}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">ticker</span>
                        <p className="text-brand-navy">{ticker.toUpperCase() || 'N/A'}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">Asset Type</span>
                        <p className="text-brand-navy">{type}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">Total Supply</span>
                        <p className="text-brand-navy">{(Number(tokenSupply) || 0).toLocaleString()} units</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">aggregate valuation</span>
                        <p className="text-brand-navy">${(Number(totalValuation) || 0).toLocaleString()} USD</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">price per unit</span>
                        <p className="text-brand-navy">${tokenPrice.toLocaleString()} USD</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">compliance rule</span>
                        <p className="text-brand-navy">{complianceRule}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-text-secondary/70 uppercase">custodian trust</span>
                        <p className="text-brand-navy">{custodian}</p>
                      </div>
                    </div>

                    <div className="bg-brand-emerald/5 border border-brand-emerald/15 p-3 rounded-lg flex items-start gap-2.5 text-[10px] text-text-secondary leading-relaxed">
                      <ShieldCheck className="w-4.5 h-4.5 text-brand-emerald shrink-0 mt-0.5" />
                      <span>
                        <strong>Ledger Exemption Checked.</strong> Depository compliance validation engines confirm matching smart contracts have zero errors. Deploying is fully secure.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Actions Footer */}
              <div className="flex justify-between border-t border-borderColor pt-5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrev}
                  disabled={currentStep === 0 || loading}
                  className="flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Prev Step
                </Button>

                {currentStep === steps.length - 1 ? (
                  <Button variant="primary" size="sm" onClick={handleSubmit} disabled={loading || !name || !ticker || !tokenSupply}>
                    {loading ? 'Issuing Registry Smart Contract...' : 'Authorize & Issue Asset'}
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" onClick={handleNext} className="flex items-center gap-1.5">
                    Next Step <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
