import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { 
  TrendingUp, Users, ShieldAlert, Cpu, Activity, ArrowRight,
  TrendingDown, Globe, Award, Sparkles
} from 'lucide-react';
import { useDemoState } from '../context/DemoState';
import { Card, CardContent, CardHeader, CardTitle } from '../components/UI/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/UI/Table';
import { Button } from '../components/UI/Button';

export const Dashboard: React.FC = () => {
  const { assets, investors, transactions, auditLogs, setCurrentPage } = useDemoState();

  // Metrics calculations
  const totalValuation = assets.reduce((sum, a) => sum + a.totalValuation, 0);
  const activeAssets = assets.filter(a => a.status === 'Active').length;
  const kycPendingCount = investors.filter(i => i.kycStatus === 'Pending').length;

  // Recharts data
  const valuationTrendData = [
    { month: 'Jan', valuation: 180 },
    { month: 'Feb', valuation: 195 },
    { month: 'Mar', valuation: 220 },
    { month: 'Apr', valuation: 260 },
    { month: 'May', valuation: 290 },
    { month: 'Jun', valuation: 320 },
    { month: 'Jul', valuation: 360 }
  ];

  const distributionData = assets.map(a => ({
    name: a.ticker,
    value: a.totalValuation
  }));

  const COLORS = ['#1B365D', '#4A6FA5', '#7A8B7A', '#6F9B88'];

  return (
    <div className="space-y-6 select-none font-sans">
      
      {/* Dynamic top banner for visual wow */}
      <div className="bg-white border border-borderColor p-4 rounded-xl flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-brand-emerald" />
          </div>
          <div>
            <p className="text-xs font-bold text-brand-navy">Ledger Console Online</p>
            <p className="text-[10px] text-text-secondary">Fully synched with regulatory smart contracts for security offerings.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentPage('wizard')}>
            Tokenize Asset
          </Button>
          <Button variant="primary" size="sm" onClick={() => setCurrentPage('opportunities')}>
            Explore Assets
          </Button>
        </div>
      </div>

      {/* Numerical Performance Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <Card hoverEffect={true}>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Total Value Regulated</span>
              <h2 className="text-2xl font-bold text-brand-navy font-sans tracking-tight">
                ${(totalValuation / 1000000).toFixed(1)}M
              </h2>
              <span className="text-[10px] text-brand-emerald font-semibold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +14.2% from June
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-brand-navy/5 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-brand-navy" />
            </div>
          </CardContent>
        </Card>

        {/* Metric 2 */}
        <Card hoverEffect={true}>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Active Tokenizations</span>
              <h2 className="text-2xl font-bold text-brand-navy font-sans tracking-tight">
                {activeAssets} / {assets.length}
              </h2>
              <span className="text-[10px] text-text-secondary/70 font-semibold">
                Ledger smart contracts active
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-brand-blue/5 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-brand-blue" />
            </div>
          </CardContent>
        </Card>

        {/* Metric 3 */}
        <Card hoverEffect={true}>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">Total Shareholders</span>
              <h2 className="text-2xl font-bold text-brand-navy font-sans tracking-tight">
                {investors.length}
              </h2>
              <span className="text-[10px] text-brand-emerald font-semibold">
                KYC-Compliant whitelist
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-brand-sage/5 flex items-center justify-center">
              <Users className="w-5 h-5 text-brand-sage" />
            </div>
          </CardContent>
        </Card>

        {/* Metric 4 */}
        <Card hoverEffect={true}>
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">KYC Queue Alerts</span>
              <h2 className="text-2xl font-bold text-brand-navy font-sans tracking-tight">
                {kycPendingCount} PENDING
              </h2>
              {kycPendingCount > 0 ? (
                <span className="text-[10px] text-brand-blue font-semibold hover:underline cursor-pointer" onClick={() => setCurrentPage('compliance')}>
                  Requires operator approval
                </span>
              ) : (
                <span className="text-[10px] text-brand-emerald font-semibold">
                  Compliance queue cleared
                </span>
              )}
            </div>
            <div className="w-10 h-10 rounded-lg bg-brand-emerald/5 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-brand-emerald" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Analytics Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Valuation Trend */}
        <div className="lg:col-span-8 bg-white border border-borderColor rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-brand-navy">Assets Registry Valuation</h3>
              <p className="text-[10px] text-text-secondary font-medium">Monthly aggregate valuation tracked in smart asset contract pool ($ millions)</p>
            </div>
            <div className="text-xs font-bold text-brand-navy border border-borderColor px-2 py-1 rounded">
              YTD 2026
            </div>
          </div>
          
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={valuationTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="valGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A6FA5" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4A6FA5" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7EBEF" />
                <XAxis dataKey="month" tick={{ fontSize: 9, fill: '#5F6B7A' }} />
                <YAxis tick={{ fontSize: 9, fill: '#5F6B7A' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    border: '1px solid #E7EBEF',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontFamily: 'Inter'
                  }}
                />
                <Area type="monotone" dataKey="valuation" stroke="#4A6FA5" strokeWidth={2} fillOpacity={1} fill="url(#valGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Portfolio Allocation */}
        <div className="lg:col-span-4 bg-white border border-borderColor rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-brand-navy">Token Registry Allocation</h3>
            <p className="text-[10px] text-text-secondary font-medium">Distribution by ticker</p>
          </div>

          <div className="h-[180px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="absolute text-center">
              <span className="text-[9px] uppercase tracking-wider text-text-secondary font-bold">TOTAL</span>
              <p className="text-sm font-bold text-brand-navy">${(totalValuation / 1000000).toFixed(0)}M</p>
            </div>
          </div>

          {/* Legend labels */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-text-secondary">
            {distributionData.map((d, idx) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="truncate">{d.name} ({((d.value / totalValuation) * 100).toFixed(0)}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Ledger & Activity Log Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Ledger Transactions */}
        <div className="lg:col-span-8 bg-white border border-borderColor rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="p-5 border-b border-borderColor flex justify-between items-center bg-surface/20">
            <div>
              <h3 className="text-sm font-bold text-brand-navy">Recent Share Registry Ledger</h3>
              <p className="text-[10px] text-text-secondary font-medium">P2P secondary transfers and issuances</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setCurrentPage('registry')} className="text-xs">
              Full Ledger <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>TIMESTAMP</TableHead>
                <TableHead>TICKER</TableHead>
                <TableHead>TYPE</TableHead>
                <TableHead>RECIPIENT</TableHead>
                <TableHead className="text-right">UNITS</TableHead>
                <TableHead className="text-right">USD VALUE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.slice(0, 4).map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="text-[10px] font-mono text-text-secondary">
                    {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </TableCell>
                  <TableCell>
                    <span className="text-[10px] border border-borderColor bg-surface/50 px-1.5 py-0.5 rounded font-mono font-bold text-brand-navy">
                      {tx.assetTicker}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                      tx.type === 'Issuance' 
                        ? 'bg-brand-emerald/10 text-brand-emerald' 
                        : 'bg-brand-blue/10 text-brand-blue'
                    }`}>
                      {tx.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs truncate max-w-[120px]">{tx.receiverName}</TableCell>
                  <TableCell className="text-right text-xs font-mono">{tx.units.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-xs font-mono font-semibold">${(tx.value).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Security Audit Feed */}
        <div className="lg:col-span-4 bg-white border border-borderColor rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-brand-navy">Real-time Compliance Audit Feed</h3>
            <p className="text-[10px] text-text-secondary font-medium">Automatic system security check evaluations</p>
          </div>

          <div className="space-y-4 my-4 flex-1 overflow-y-auto max-h-[220px]">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="border-l-2 border-brand-blue/30 pl-3 space-y-0.5">
                <div className="flex justify-between items-center text-[10px] font-mono text-text-secondary">
                  <span>{log.actor}</span>
                  <span>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <h4 className="text-xs font-bold text-brand-navy">{log.action}</h4>
                <p className="text-[10px] text-text-secondary line-clamp-2">{log.details}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-borderColor pt-3">
            <Button variant="outline" size="sm" fullWidth onClick={() => setCurrentPage('admin')}>
              Audit Settings & Flags
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
