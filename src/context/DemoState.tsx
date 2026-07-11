import React, { createContext, useContext, useState, useEffect } from 'react';

// Type definitions for our registry platform
export interface AssetOpportunity {
  id: string;
  name: string;
  ticker: string;
  type: 'Equity' | 'Debt' | 'Real Estate' | 'Venture Capital';
  description: string;
  totalValuation: number;
  tokenSupply: number;
  availableSupply: number;
  tokenPrice: number;
  minimumInvestment: number;
  complianceRule: string;
  custodian: string;
  status: 'Active' | 'Pending' | 'Fully Subscribed' | 'Draft';
  investorsCount: number;
}

export interface Investor {
  id: string;
  name: string;
  email: string;
  country: string;
  kycStatus: 'Approved' | 'Pending' | 'Rejected' | 'Not Started';
  investorType: 'Accredited' | 'Institutional' | 'Retail';
  holdings: { [assetId: string]: number }; // assetId -> amount of tokens
  totalInvested: number;
  onboardingStep: number; // For onboarding wizard tracking
  restricted: boolean;
}

export interface Transaction {
  id: string;
  timestamp: string;
  assetId: string;
  assetName: string;
  assetTicker: string;
  type: 'Issuance' | 'Transfer' | 'Redemption' | 'Subscription';
  senderId?: string;
  senderName?: string;
  receiverId: string;
  receiverName: string;
  units: number;
  value: number; // in USD
  status: 'Success' | 'Processing' | 'Failed';
  complianceApproved: boolean;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  category: 'Compliance' | 'Registry' | 'Security' | 'Tenant' | 'Wizard';
  details: string;
}

export interface FeatureFlags {
  secondaryTrading: boolean;
  autoCompliance: boolean;
  mfaEnforced: boolean;
  eligibilityCheck: boolean;
}

export interface DemoStateContextProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  assets: AssetOpportunity[];
  setAssets: React.Dispatch<React.SetStateAction<AssetOpportunity[]>>;
  investors: Investor[];
  setInvestors: React.Dispatch<React.SetStateAction<Investor[]>>;
  transactions: Transaction[];
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>;
  auditLogs: AuditLog[];
  setAuditLogs: React.Dispatch<React.SetStateAction<AuditLog[]>>;
  featureFlags: FeatureFlags;
  setFeatureFlags: (flags: FeatureFlags) => void;
  currentTenant: string;
  setCurrentTenant: (tenant: string) => void;
  wizardDraft: Partial<AssetOpportunity> & { currentStep?: number };
  setWizardDraft: React.Dispatch<React.SetStateAction<Partial<AssetOpportunity> & { currentStep?: number }>>;
  notifications: Array<{ id: string; type: string; title: string; desc: string; time: string; read: boolean }>;
  setNotifications: React.Dispatch<React.SetStateAction<Array<{ id: string; type: string; title: string; desc: string; time: string; read: boolean }>>>;
  addTransaction: (tx: Omit<Transaction, 'id' | 'timestamp' | 'status' | 'complianceApproved'>) => void;
  transferShares: (assetId: string, senderId: string, receiverId: string, amount: number) => { success: boolean; error?: string };
  approveInvestorKYC: (investorId: string) => void;
  toggleFeatureFlag: (flag: keyof FeatureFlags) => void;
  addNotification: (title: string, desc: string, type?: string) => void;
}

const DemoStateContext = createContext<DemoStateContextProps | undefined>(undefined);

export const DemoStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation / Custom Router state
  const [currentPage, setCurrentPage] = useState<string>('loading');

  // Tenant state
  const [currentTenant, setCurrentTenant] = useState<string>('Apex Capital Corp');

  // Pre-configured dynamic datasets
  const [assets, setAssets] = useState<AssetOpportunity[]>([
    {
      id: 'asset-1',
      name: 'SpaceX Secondary Series N',
      ticker: 'SPACEX-N',
      type: 'Equity',
      description: 'Secondary share liquidity pools for Series N equity registry. Eligible for qualified institutional buyers only.',
      totalValuation: 210000000,
      tokenSupply: 2100000,
      availableSupply: 420000,
      tokenPrice: 100.00,
      minimumInvestment: 50000,
      complianceRule: 'Rule 506(c) - Accredited QIBs Only',
      custodian: 'Kingdom Trust Company',
      status: 'Active',
      investorsCount: 34
    },
    {
      id: 'asset-2',
      name: 'Aero Capital Growth Fund IV',
      ticker: 'AERO-IV',
      type: 'Venture Capital',
      description: 'Tokenized LP interest in late-stage aerospace technology and commercial infrastructure venture fund.',
      totalValuation: 75000000,
      tokenSupply: 750000,
      availableSupply: 150000,
      tokenPrice: 100.00,
      minimumInvestment: 25000,
      complianceRule: 'Regulation S - Non-US Accredited Only',
      custodian: 'Fidelity Digital Assets',
      status: 'Active',
      investorsCount: 18
    },
    {
      id: 'asset-3',
      name: 'Lexington Prime Multifamily Fund',
      ticker: 'LEXPM-RE',
      type: 'Real Estate',
      description: 'Fractionalized real estate tokenization of premium multi-tenant residential properties across Eastern Seaboard.',
      totalValuation: 45000000,
      tokenSupply: 450000,
      availableSupply: 0,
      tokenPrice: 100.00,
      minimumInvestment: 10000,
      complianceRule: 'Regulation D - Accredited Investors',
      custodian: 'Anchorage Digital',
      status: 'Fully Subscribed',
      investorsCount: 52
    },
    {
      id: 'asset-4',
      name: 'Helix BioMed Yield Notes V',
      ticker: 'HELIX-Y5',
      type: 'Debt',
      description: 'Structured senior secured debt tokens yielding 8.5% APY, backed by Helix Biotech R&D facilities.',
      totalValuation: 30000000,
      tokenSupply: 300000,
      availableSupply: 120000,
      tokenPrice: 100.00,
      minimumInvestment: 15000,
      complianceRule: 'Regulation D - Accredited & QIB',
      custodian: 'Prime Trust LLC',
      status: 'Active',
      investorsCount: 12
    }
  ]);

  const [investors, setInvestors] = useState<Investor[]>([
    {
      id: 'inv-1',
      name: 'Elon Musk',
      email: 'elon@tesla.com',
      country: 'United States',
      kycStatus: 'Approved',
      investorType: 'Accredited',
      holdings: { 'asset-1': 1200000, 'asset-2': 10000, 'asset-4': 25000 },
      totalInvested: 123500000,
      onboardingStep: 4,
      restricted: false
    },
    {
      id: 'inv-2',
      name: 'Sequoia Capital LP',
      email: 'operations@sequoiacap.com',
      country: 'United States',
      kycStatus: 'Approved',
      investorType: 'Institutional',
      holdings: { 'asset-1': 400000, 'asset-2': 400000, 'asset-3': 150000 },
      totalInvested: 95000000,
      onboardingStep: 4,
      restricted: false
    },
    {
      id: 'inv-3',
      name: 'Andreessen Horowitz Funds',
      email: 'gp@a16z.com',
      country: 'United States',
      kycStatus: 'Approved',
      investorType: 'Institutional',
      holdings: { 'asset-1': 80000, 'asset-3': 200000, 'asset-4': 85000 },
      totalInvested: 36500000,
      onboardingStep: 4,
      restricted: false
    },
    {
      id: 'inv-4',
      name: 'Yuki Tanaka',
      email: 'y.tanaka@japanvc.tokyo',
      country: 'Japan',
      kycStatus: 'Approved',
      investorType: 'Accredited',
      holdings: { 'asset-2': 50000, 'asset-3': 48000 },
      totalInvested: 9800000,
      onboardingStep: 4,
      restricted: false
    },
    {
      id: 'inv-5',
      name: 'Sofia Rodriguez',
      email: 'sofia.r@madridfunds.es',
      country: 'Spain',
      kycStatus: 'Pending',
      investorType: 'Retail',
      holdings: {},
      totalInvested: 0,
      onboardingStep: 2,
      restricted: false
    },
    {
      id: 'inv-6',
      name: 'Amara Diop',
      email: 'a.diop@dakarholdings.sn',
      country: 'Senegal',
      kycStatus: 'Not Started',
      investorType: 'Accredited',
      holdings: {},
      totalInvested: 0,
      onboardingStep: 1,
      restricted: false
    }
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'tx-101',
      timestamp: '2026-07-10T14:32:00Z',
      assetId: 'asset-1',
      assetName: 'SpaceX Secondary Series N',
      assetTicker: 'SPACEX-N',
      type: 'Issuance',
      receiverId: 'inv-1',
      receiverName: 'Elon Musk',
      units: 1200000,
      value: 120000000,
      status: 'Success',
      complianceApproved: true
    },
    {
      id: 'tx-102',
      timestamp: '2026-07-10T16:45:00Z',
      assetId: 'asset-1',
      assetName: 'SpaceX Secondary Series N',
      assetTicker: 'SPACEX-N',
      type: 'Subscription',
      receiverId: 'inv-2',
      receiverName: 'Sequoia Capital LP',
      units: 400000,
      value: 40000000,
      status: 'Success',
      complianceApproved: true
    },
    {
      id: 'tx-103',
      timestamp: '2026-07-11T09:12:00Z',
      assetId: 'asset-2',
      assetName: 'Aero Capital Growth Fund IV',
      assetTicker: 'AERO-IV',
      type: 'Transfer',
      senderId: 'inv-2',
      senderName: 'Sequoia Capital LP',
      receiverId: 'inv-4',
      receiverName: 'Yuki Tanaka',
      units: 50000,
      value: 5000000,
      status: 'Success',
      complianceApproved: true
    },
    {
      id: 'tx-104',
      timestamp: '2026-07-11T18:24:00Z',
      assetId: 'asset-4',
      assetName: 'Helix BioMed Yield Notes V',
      assetTicker: 'HELIX-Y5',
      type: 'Subscription',
      receiverId: 'inv-3',
      receiverName: 'Andreessen Horowitz Funds',
      units: 85000,
      value: 8500000,
      status: 'Success',
      complianceApproved: true
    }
  ]);

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    {
      id: 'log-1',
      timestamp: '2026-07-10T14:30:12Z',
      action: 'Depository Vault Created',
      actor: 'System Ledger Engine',
      category: 'Registry',
      details: 'Initialized secure custody deposit ledger mapping to SPACEX-N smart contracts.'
    },
    {
      id: 'log-2',
      timestamp: '2026-07-10T15:20:44Z',
      action: 'Tenant Whitelist Rule Modified',
      actor: 'Alex Rivers (Compliance Admin)',
      category: 'Compliance',
      details: 'Added Rule 506(c) SEC exemptions validator flag for Apex Capital Corp opportunities.'
    },
    {
      id: 'log-3',
      timestamp: '2026-07-11T09:11:02Z',
      action: 'Secondary Peer-to-Peer Transfer Check',
      actor: 'Eligibility Engine Validator',
      category: 'Compliance',
      details: 'Approved transfer of 50,000 AERO-IV tokens from Sequoia Capital LP to Yuki Tanaka. Verified Japanese Reg S compliance.'
    },
    {
      id: 'log-4',
      timestamp: '2026-07-11T20:10:00Z',
      action: 'Feature Flag Modified',
      actor: 'Apex System Operator',
      category: 'Tenant',
      details: 'Enabled secondary market fractional order matching engine for the staging environment.'
    }
  ]);

  const [featureFlags, setFeatureFlagsState] = useState<FeatureFlags>({
    secondaryTrading: true,
    autoCompliance: true,
    mfaEnforced: false,
    eligibilityCheck: true
  });

  const toggleFeatureFlag = (flag: keyof FeatureFlags) => {
    setFeatureFlagsState(prev => {
      const updated = { ...prev, [flag]: !prev[flag] };
      addAuditLog(`Toggle Feature Flag: ${flag}`, `Operator updated flag value to: ${updated[flag]}`, 'Tenant');
      return updated;
    });
  };

  // Saved wizard drafts state
  const [wizardDraft, setWizardDraft] = useState<Partial<AssetOpportunity> & { currentStep?: number }>({
    currentStep: 0,
    name: '',
    ticker: '',
    type: 'Equity',
    totalValuation: 0,
    tokenSupply: 0,
    tokenPrice: 100,
    minimumInvestment: 10000,
    complianceRule: 'Rule 506(c) - Accredited QIBs Only',
    custodian: 'Kingdom Trust Company',
  });

  // System notifications state
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      type: 'compliance',
      title: 'KYC Verification Required',
      desc: 'Sofia Rodriguez submitted compliance documents for Reg S validation.',
      time: '15m ago',
      read: false
    },
    {
      id: 'notif-2',
      type: 'registry',
      title: 'Subscription Requested',
      desc: 'Andreessen Horowitz initiated subscription order for Helix BioMed Notes.',
      time: '2h ago',
      read: false
    },
    {
      id: 'notif-3',
      type: 'security',
      title: 'API Access Token Revoked',
      desc: 'Staging API client secret revoked by organization admin.',
      time: '1d ago',
      read: true
    }
  ]);

  const addNotification = (title: string, desc: string, type: string = 'info') => {
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        type,
        title,
        desc,
        time: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const addAuditLog = (action: string, details: string, category: AuditLog['category'] = 'Registry') => {
    setAuditLogs(prev => [
      {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action,
        actor: 'System Administrator',
        category,
        details
      },
      ...prev
    ]);
  };

  // Add transaction to ledger, updates holdings and portfolios
  const addTransaction = (txData: Omit<Transaction, 'id' | 'timestamp' | 'status' | 'complianceApproved'>) => {
    const txId = `tx-${Math.floor(100000 + Math.random() * 900000)}`;
    const newTx: Transaction = {
      ...txData,
      id: txId,
      timestamp: new Date().toISOString(),
      status: 'Success',
      complianceApproved: true
    };

    setTransactions(prev => [newTx, ...prev]);

    // Log to audit log
    addAuditLog(
      `Asset Ledger Transaction Recorded`,
      `Executed ${newTx.type} of ${newTx.units.toLocaleString()} ${newTx.assetTicker} from ${newTx.senderName || 'ISSUANCE'} to ${newTx.receiverName}.`,
      'Registry'
    );
  };

  // Transfer implementation modifying holdings
  const transferShares = (assetId: string, senderId: string, receiverId: string, amount: number) => {
    const sender = investors.find(i => i.id === senderId);
    const receiver = investors.find(i => i.id === receiverId);
    const asset = assets.find(a => a.id === assetId);

    if (!asset) return { success: false, error: 'Asset not found in Registry.' };
    if (!sender) return { success: false, error: 'Sender not found.' };
    if (!receiver) return { success: false, error: 'Receiver not found.' };

    const senderHoldings = sender.holdings[assetId] || 0;
    if (senderHoldings < amount) {
      return { success: false, error: `Insufficient share balance. Available: ${senderHoldings.toLocaleString()} tokens.` };
    }

    if (receiver.restricted) {
      return { success: false, error: 'Compliance Error: Recipient account is restricted.' };
    }

    if (featureFlags.eligibilityCheck && receiver.kycStatus !== 'Approved') {
      return { success: false, error: 'Compliance Error: Recipient KYC compliance status must be Approved.' };
    }

    // Process balances
    setInvestors(prev => prev.map(inv => {
      if (inv.id === senderId) {
        const updatedHoldings = { ...inv.holdings };
        updatedHoldings[assetId] = (updatedHoldings[assetId] || 0) - amount;
        if (updatedHoldings[assetId] === 0) delete updatedHoldings[assetId];
        
        const newTotalInvested = Object.entries(updatedHoldings).reduce((sum, [aId, qty]) => {
          const matchingAsset = assets.find(a => a.id === aId);
          return sum + (qty * (matchingAsset?.tokenPrice || 100));
        }, 0);

        return { ...inv, holdings: updatedHoldings, totalInvested: newTotalInvested };
      }

      if (inv.id === receiverId) {
        const updatedHoldings = { ...inv.holdings };
        updatedHoldings[assetId] = (updatedHoldings[assetId] || 0) + amount;
        
        const newTotalInvested = Object.entries(updatedHoldings).reduce((sum, [aId, qty]) => {
          const matchingAsset = assets.find(a => a.id === aId);
          return sum + (qty * (matchingAsset?.tokenPrice || 100));
        }, 0);

        return { ...inv, holdings: updatedHoldings, totalInvested: newTotalInvested };
      }

      return inv;
    }));

    // Record transaction
    addTransaction({
      assetId,
      assetName: asset.name,
      assetTicker: asset.ticker,
      type: 'Transfer',
      senderId,
      senderName: sender.name,
      receiverId,
      receiverName: receiver.name,
      units: amount,
      value: amount * asset.tokenPrice
    });

    addNotification(
      'Transfer Completed',
      `Transferred ${amount.toLocaleString()} ${asset.ticker} from ${sender.name} to ${receiver.name}.`,
      'registry'
    );

    return { success: true };
  };

  // KYC Approval function
  const approveInvestorKYC = (investorId: string) => {
    const investor = investors.find(i => i.id === investorId);
    if (!investor) return;

    setInvestors(prev => prev.map(inv => {
      if (inv.id === investorId) {
        return { ...inv, kycStatus: 'Approved' };
      }
      return inv;
    }));

    addAuditLog(
      'Investor KYC Approved',
      `Investor ${investor.name} compliance status changed to Approved. Whitelist updated.`,
      'Compliance'
    );

    addNotification(
      'KYC Verified',
      `KYC clearance completed for investor ${investor.name}.`,
      'compliance'
    );
  };

  // Initialize and simulate random audit logs to make the dashboard feel active and real
  useEffect(() => {
    if (currentPage === 'loading') return;

    const interval = setInterval(() => {
      // Simulate minor platform events
      const actions = [
        { action: 'Health Check Verified', detail: 'Ledger synchronization height matched mainnet anchor.', category: 'Security' },
        { action: 'Eligibility Cached', detail: 'Refreshed restriction lists for 12 European jurisdictions.', category: 'Compliance' },
        { action: 'Rate Limit Review', detail: 'Tenant API key validation request handled within 4ms.', category: 'Tenant' }
      ];
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      
      setAuditLogs(prev => [
        {
          id: `log-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: randomAction.action,
          actor: 'System Automated Guard',
          category: randomAction.category as AuditLog['category'],
          details: randomAction.detail
        },
        ...prev.slice(0, 19) // Cap in-memory history logs
      ]);
    }, 45000);

    return () => clearInterval(interval);
  }, [currentPage]);

  return (
    <DemoStateContext.Provider value={{
      currentPage,
      setCurrentPage,
      assets,
      setAssets,
      investors,
      setInvestors,
      transactions,
      setTransactions,
      auditLogs,
      setAuditLogs,
      featureFlags,
      setFeatureFlags: setFeatureFlagsState,
      currentTenant,
      setCurrentTenant,
      wizardDraft,
      setWizardDraft,
      notifications,
      setNotifications,
      addTransaction,
      transferShares,
      approveInvestorKYC,
      toggleFeatureFlag,
      addNotification
    }}>
      {children}
    </DemoStateContext.Provider>
  );
};

export const useDemoState = () => {
  const context = useContext(DemoStateContext);
  if (!context) {
    throw new Error('useDemoState must be used within a DemoStateProvider');
  }
  return context;
};
