import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, CheckCircle2, Shield, Cpu, Activity, LayoutGrid, FileText } from 'lucide-react';
import { useDemoState } from '../context/DemoState';
import { AssetVisualizer } from '../components/UI/AssetVisualizer';
import { Button } from '../components/UI/Button';

export const LandingPage: React.FC = () => {
  const { setCurrentPage } = useDemoState();
  const [activeTab, setActiveTab] = useState<'registry' | 'tokenization' | 'compliance'>('registry');

  // Simple scroll animate helper
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      id: 'registry',
      icon: LayoutGrid,
      title: 'Digital Registrar Ledger',
      desc: 'Ditch spreadsheets for real-time cap tables, share transfers, and automated shareholder registers locked on a secure registry engine.',
      benefits: ['Instant secondary settlement', 'Fully audited regulatory ledger', 'Automatic share certificate updates']
    },
    {
      id: 'tokenization',
      icon: Cpu,
      title: 'Fractionalization Engine',
      desc: 'Tokenize real estate, venture interest, or debt. Fractionalize private holdings into compliant digital ledger representations in minutes.',
      benefits: ['Flexible unit structures', 'Reg S / Reg D rule whitelist', 'Fractional liquidity matching']
    },
    {
      id: 'compliance',
      icon: Shield,
      title: 'Regulated Eligibility Engine',
      desc: 'Verify shareholder qualification profiles. Automatically reject trades that violate lock-up windows or restricted country blocklists.',
      benefits: ['Automated KYC/AML verification', 'Jurisdiction-specific rules whitelist', 'Continuous lock-up monitoring']
    }
  ];

  return (
    <div className="bg-[#F7F8FA] min-h-screen text-text-primary overflow-x-hidden font-sans relative">
      
      {/* Top Static Nav Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-borderColor/60 z-40 select-none">
        <div className="max-w-7xl mx-auto px-6 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center shadow-sm">
              <span className="text-white font-serif text-sm font-bold">O</span>
            </div>
            <span className="font-sans font-bold text-text-primary text-base tracking-tighter">OpenReal</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-text-secondary select-none">
            <a href="#product" className="hover:text-text-primary transition-colors">Infrastructure</a>
            <a href="#story" className="hover:text-text-primary transition-colors">Ledger Security</a>
            <a href="#compliance" className="hover:text-text-primary transition-colors">Compliance</a>
            <a href="#operator" className="hover:text-text-primary transition-colors">Integrations</a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setCurrentPage('login')}>
              Operator Login
            </Button>
            <Button variant="primary" size="sm" onClick={() => setCurrentPage('dashboard')}>
              Explore Platform <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center select-none">
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 bg-brand-navy/5 border border-brand-navy/10 px-3 py-1 rounded-full text-xs font-bold text-brand-navy">
            <span>Enterprise Private Markets Ledger</span>
            <ChevronRight className="w-3 h-3" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-text-primary leading-[1.08] font-sans">
            The Future of Private Market Infrastructure
          </h1>

          <p className="text-sm md:text-base font-semibold text-text-secondary max-w-xl leading-relaxed">
            A regulated private registry and digital asset tokenization engine built for institutional asset managers, startup cap tables, and security issuers. Beautifully compliant. Stripe-level polish.
          </p>

          {/* Core sub-bullets */}
          <div className="grid grid-cols-2 gap-4 text-xs font-bold text-text-secondary pt-2">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
              <span>Real-time Cap Table</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
              <span>KYC Whitelist Engine</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-sage" />
              <span>Tokenization Wizard</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-navy" />
              <span>Audit-Ready Ledger</span>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button variant="primary" size="lg" onClick={() => setCurrentPage('dashboard')}>
              Explore Platform
            </Button>
            <Button variant="outline" size="lg" onClick={() => setCurrentPage('login')}>
              Request Demo
            </Button>
          </div>
        </div>

        {/* Central interactive visualization */}
        <div className="lg:col-span-6 flex items-center justify-center relative">
          <div className="w-full max-w-[480px]">
            <AssetVisualizer />
            <p className="text-center text-[10px] text-text-secondary mt-3 font-semibold">
              Interactive Registry Graph. Hover nodes to inspect ledger records.
            </p>
          </div>
        </div>
      </section>

      {/* Storytelling Product Tabs Showcase */}
      <section id="product" className="max-w-7xl mx-auto px-6 py-20 border-t border-borderColor/60">
        <div className="text-center max-w-2xl mx-auto space-y-4 select-none">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">
            Core Modules
          </p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-brand-navy">
            Institutional-Grade Tokenization Suite
          </h2>
          <p className="text-xs md:text-sm font-semibold text-text-secondary">
            Every component is pre-configured to adhere to Reg D/S compliance, ensuring that all fractional assets maintain a valid state ledger.
          </p>
        </div>

        {/* Horizontal Navigation tabs */}
        <div className="flex justify-center gap-4 mt-12 select-none">
          {features.map((f) => {
            const isActive = activeTab === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActiveTab(f.id as any)}
                className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all ${
                  isActive
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'bg-white border-borderColor text-text-secondary hover:border-brand-blue/30'
                }`}
              >
                {f.title}
              </button>
            );
          })}
        </div>

        {/* Tab content body */}
        <div className="mt-8 max-w-4xl mx-auto bg-white border border-borderColor rounded-2xl p-6 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-6">
            {features.map((f) => {
              if (f.id !== activeTab) return null;
              const Icon = f.icon;
              return (
                <div key={f.id} className="space-y-6">
                  <div className="w-10 h-10 rounded-lg bg-surface flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand-blue" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">{f.title}</h3>
                  <p className="text-xs font-semibold text-text-secondary leading-relaxed">{f.desc}</p>
                  
                  <div className="space-y-2 pt-2">
                    {f.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2.5 text-xs text-text-primary">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                        <span className="font-semibold">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Conceptual Flow Visualizer */}
          <div className="md:col-span-6 bg-surface/50 border border-borderColor rounded-xl p-6 relative min-h-[220px] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[9px] bg-brand-sage/20 text-brand-sage px-2 py-0.5 rounded font-bold uppercase">
                Active Ledger Flow
              </span>
              <p className="text-xs font-bold text-brand-navy mt-1">Smart Rule Ledger Validation</p>
            </div>
            
            <div className="space-y-2 my-4">
              <div className="bg-white border border-borderColor p-2.5 rounded-lg flex items-center justify-between text-xs shadow-sm">
                <span className="font-semibold">Verify Accredited Status</span>
                <span className="text-[10px] text-brand-emerald font-bold">PASS</span>
              </div>
              <div className="bg-white border border-borderColor p-2.5 rounded-lg flex items-center justify-between text-xs shadow-sm">
                <span className="font-semibold">Locked Transfer Balance Check</span>
                <span className="text-[10px] text-brand-emerald font-bold">PASS</span>
              </div>
              <div className="bg-white border border-borderColor p-2.5 rounded-lg flex items-center justify-between text-xs shadow-sm opacity-60">
                <span className="font-semibold">Depository Settlement Sweep</span>
                <span className="text-[10px] text-text-secondary font-bold">PENDING</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-text-secondary font-medium">
              <span>Apex Registry v1.2</span>
              <span>Ledger Verified 🛡️</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ledger Security Section */}
      <section id="story" className="max-w-7xl mx-auto px-6 py-20 border-t border-borderColor/60 select-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">
              Ledger Security
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-brand-navy font-sans">
              Cryptographically Verified Registries
            </h2>
            <p className="text-xs md:text-sm font-semibold text-text-secondary leading-relaxed">
              Every ledger transaction (issuance, secondary trading, redemption) creates a verified cryptographic block hash. OpenReal enforces mathematical data integrity, preventing backdated equity allocations, double-spend vulnerabilities, or manual register overrides.
            </p>
            
            <div className="space-y-3 pt-2">
              {[
                'Merkle root consensus checkpoints',
                'Distributed audit ledgers for compliance authorities',
                'Secure escrow depository custody locks'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-text-primary">
                  <CheckCircle2 className="w-4.5 h-4.5 text-brand-emerald shrink-0" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-7 bg-white border border-borderColor rounded-2xl p-6 relative min-h-[300px] flex flex-col justify-between overflow-hidden shadow-sm">
            <div className="absolute inset-0 grid-lines opacity-10" />
            
            {/* Registry block sequence animation visual */}
            <div className="space-y-4 z-10 w-full">
              <div className="flex justify-between items-center text-[10px] text-text-secondary font-bold font-mono">
                <span>Active Ledger Hash Blocks</span>
                <span className="text-brand-emerald flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald pulse-dot inline-block" /> SYNCHRONIZED
                </span>
              </div>
              
              <div className="space-y-3 pt-2">
                {[
                  { height: 'Block #48,102', hash: '0x9a4b...2d3f', status: 'VERIFIED', time: '12s ago', desc: 'Transfer 50,000 AERO-IV to Yuki Tanaka' },
                  { height: 'Block #48,101', hash: '0x3c7e...f8a1', status: 'VERIFIED', time: '2m ago', desc: 'Subscription SpaceX Secondary Series N' },
                  { height: 'Block #48,100', hash: '0xe2d4...a9c3', status: 'VERIFIED', time: '10m ago', desc: 'Smart Contract Genesis Deployment' }
                ].map((block, bIdx) => (
                  <div key={bIdx} className="bg-surface/50 border border-borderColor p-3 rounded-xl flex items-center justify-between text-xs hover:border-brand-blue/20 transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-brand-navy">{block.height}</span>
                        <span className="text-[10px] text-text-secondary font-mono bg-white border border-borderColor px-1.5 py-0.5 rounded">{block.hash}</span>
                      </div>
                      <p className="text-[10px] text-text-secondary font-medium mt-1">{block.desc}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] bg-brand-emerald/10 text-brand-emerald px-2 py-0.5 rounded font-bold">{block.status}</span>
                      <p className="text-[9px] text-text-secondary/70 mt-1">{block.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance Checker Section */}
      <section id="compliance" className="max-w-7xl mx-auto px-6 py-20 border-t border-borderColor/60 select-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 bg-white border border-borderColor rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-brand-navy uppercase tracking-wider font-sans">Automated SEC Exemption Checker</h3>
            <p className="text-[10px] text-text-secondary leading-relaxed">
              Our compliance engine continuously tests every ledger address against jurisdiction whitelist guidelines.
            </p>
            
            <div className="space-y-2.5 pt-2">
              {[
                { title: 'Identity Verification (KYC/AML)', desc: 'Clears investor name, passport files, and database checks.', status: 'PASS' },
                { title: 'Exemption Whitelist Check', desc: 'Verifies accredited investor status under Rule 506(c).', status: 'PASS' },
                { title: 'Jurisdiction Lock-Up Check', desc: 'Blocks transaction if recipient matches embargo blocklist.', status: 'PASS' }
              ].map((item, idx) => (
                <div key={idx} className="bg-surface/30 border border-borderColor p-3 rounded-lg flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-brand-navy">{item.title}</p>
                    <p className="text-[10px] text-text-secondary">{item.desc}</p>
                  </div>
                  <span className="text-[10px] bg-brand-emerald/10 text-brand-emerald px-2 py-0.5 rounded font-bold">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">
              Compliance Suite
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-brand-navy font-sans">
              Continuous Regulatory Validation
            </h2>
            <p className="text-xs md:text-sm font-semibold text-text-secondary leading-relaxed">
              Private offerings require strict guardrails. OpenReal automates the validation check of lock-up timelines, restricted country filters, and accredited status at the transfer layer. Non-compliant trades are locked and logged instantly.
            </p>
            <div className="pt-2">
              <Button variant="outline" size="md" onClick={() => setCurrentPage('compliance')}>
                Open Compliance Desk
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section id="operator" className="max-w-7xl mx-auto px-6 py-20 border-t border-borderColor/60 select-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">
              Developer Hub
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-brand-navy font-sans">
              First-Party REST Ledger API
            </h2>
            <p className="text-xs md:text-sm font-semibold text-text-secondary leading-relaxed">
              Settle transactions, verify whitelists, or retrieve cap table allocations programmatically. Integrate OpenReal private registries directly into your organization desk using our developer-first API tokens.
            </p>
            <div className="flex gap-4 pt-2">
              <Button variant="primary" size="sm" onClick={() => setCurrentPage('admin')}>
                Open Developer Desk
              </Button>
              <Button variant="ghost" size="sm" disabled>
                View API Docs
              </Button>
            </div>
          </div>
          
          <div className="lg:col-span-7 bg-[#1B365D] text-white rounded-2xl p-5 md:p-6 shadow-xl border border-brand-navy/60 font-mono text-[10.5px] space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
              </div>
              <span className="text-[9px] text-white/50">curl_allocate_shares.sh</span>
            </div>
            
            <div className="space-y-1.5 text-white/95">
              <p className="text-brand-champagne/80 font-bold select-none"># Initialize programmatic share issuance</p>
              <p>curl -X POST https://api.openreal.io/v1/ledger/transactions \</p>
              <p className="pl-4">-H "Authorization: Bearer op_live_4a9b23f8..." \</p>
              <p className="pl-4">-H "Content-Type: application/json" \</p>
              <p className="pl-4">-d {"{"}</p>
              <p className="pl-8">"assetTicker": "SPACEX-N",</p>
              <p className="pl-8">"recipientEmail": "elon@tesla.com",</p>
              <p className="pl-8">"units": 1000,</p>
              <p className="pl-8">"priceUsd": 100.00</p>
              <p className="pl-4">{"}"}</p>
            </div>
            
            <div className="border-t border-white/10 pt-3 text-brand-emerald font-bold">
              <span>➔ 201 Created - ledger transaction finalized (0x9a4b...)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Numerical Stats Dashboard Preview */}
      <section className="bg-brand-navy text-white py-20 select-none">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl md:text-5xl font-bold font-serif">$2.4B+</h3>
            <p className="text-xs font-semibold text-brand-champagne">Total Assets Regulated</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl md:text-5xl font-bold font-serif">14,200+</h3>
            <p className="text-xs font-semibold text-brand-champagne">Ledger Registries</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl md:text-5xl font-bold font-serif">&lt; 4ms</h3>
            <p className="text-xs font-semibold text-brand-champagne">Settlement Resolution</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl md:text-5xl font-bold font-serif">100%</h3>
            <p className="text-xs font-semibold text-brand-champagne">Compliance Assurance</p>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-borderColor/60 text-xs font-semibold text-text-secondary select-none">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-brand-navy flex items-center justify-center">
            <span className="text-white font-serif text-[10px] font-bold">O</span>
          </div>
          <span className="font-sans font-bold text-text-primary text-sm tracking-tighter">OpenReal</span>
        </div>
        
        <div>
          <p>© 2026 OpenReal Infrastructure Platform. Regulated private market systems.</p>
        </div>

        <div className="flex gap-4">
          <span className="hover:text-text-primary cursor-pointer">Security Protocol</span>
          <span className="hover:text-text-primary cursor-pointer">Terms of Ledger</span>
        </div>
      </footer>
    </div>
  );
};
