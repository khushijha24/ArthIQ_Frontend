// TEMPORARY mock data so the frontend is fully navigable before the
// backend/ML services are live. Every value here is shaped exactly like
// the API responses documented in README.md — swap these constants for
// `services/*.ts` API calls once the endpoints exist. Search the codebase
// for "MOCK:" to find every place that needs to be rewired.

import type {
  FinancialProduct,
  PortfolioHolding,
  Goal,
  AIInsight,
  RiskProfile,
} from '@/types/finance'

export const MOCK_RISK_PROFILE: RiskProfile = {
  score: 64,
  level: 'moderate',
  horizonYears: 12,
}

export const MOCK_PORTFOLIO_HEALTH = 78

export const MOCK_PORTFOLIO_SUMMARY = {
  investedAmount: 842000,
  currentValue: 963400,
  totalReturns: 121400,
  returnsPercent: 14.42,
  xirr: 16.8,
}

export const MOCK_HOLDINGS: PortfolioHolding[] = [
  { id: 'h1', productId: 'mf-01', productName: 'Nifty 50 Index Fund', category: 'mutual_fund', investedAmount: 240000, currentValue: 289600, allocationPercent: 30 },
  { id: 'h2', productId: 'stk-01', productName: 'Direct Equity Basket', category: 'stock', investedAmount: 180000, currentValue: 214800, allocationPercent: 22 },
  { id: 'h3', productId: 'gold-01', productName: 'Sovereign Gold Bonds', category: 'gold', investedAmount: 120000, currentValue: 138500, allocationPercent: 14 },
  { id: 'h4', productId: 'fd-01', productName: 'HDFC Fixed Deposit', category: 'fd', investedAmount: 160000, currentValue: 172300, allocationPercent: 18 },
  { id: 'h5', productId: 'bond-01', productName: 'RBI Floating Rate Bond', category: 'bond', investedAmount: 92000, currentValue: 97400, allocationPercent: 10 },
  { id: 'h6', productId: 'sav-01', productName: 'High-Yield Savings', category: 'savings', investedAmount: 50000, currentValue: 50800, allocationPercent: 6 },
]

export const MOCK_PORTFOLIO_TIMELINE = [
  { month: 'Mar', value: 780000 },
  { month: 'Apr', value: 802000 },
  { month: 'May', value: 795000 },
  { month: 'Jun', value: 831000 },
  { month: 'Jul', value: 858000 },
  { month: 'Aug', value: 902000 },
  { month: 'Sep', value: 963400 },
]

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', name: 'Retirement Corpus', targetAmount: 20000000, currentAmount: 3400000, targetDate: '2050-01-01', monthlyContribution: 25000, priority: 'high', expectedReturnPercent: 12 },
  { id: 'g2', name: "Child's Education", targetAmount: 4500000, currentAmount: 820000, targetDate: '2036-06-01', monthlyContribution: 12000, priority: 'high', expectedReturnPercent: 11 },
  { id: 'g3', name: 'Dream Home Down Payment', targetAmount: 2500000, currentAmount: 960000, targetDate: '2029-01-01', monthlyContribution: 18000, priority: 'medium', expectedReturnPercent: 9 },
  { id: 'g4', name: 'Emergency Fund', targetAmount: 600000, currentAmount: 540000, targetDate: '2027-01-01', monthlyContribution: 5000, priority: 'medium', expectedReturnPercent: 6.5 },
]

export const MOCK_AI_INSIGHTS: AIInsight[] = [
  {
    id: 'i1',
    type: 'allocation',
    title: 'Equity allocation is 8% below your target band',
    explanation:
      'Based on your moderate risk profile and 12-year horizon, a 60% equity allocation is suggested. You are currently at 52%. Increasing SIPs in diversified equity funds could close this gap over 6 months.',
    confidence: 87,
  },
  {
    id: 'i2',
    type: 'opportunity',
    title: 'Idle savings balance earning below-inflation returns',
    explanation:
      '₹50,800 has sat in your savings account for 90+ days. Moving a portion into a liquid fund or short-term FD ladder could improve post-tax returns without reducing liquidity meaningfully.',
    confidence: 79,
  },
  {
    id: 'i3',
    type: 'risk',
    title: 'Concentration risk in direct equity basket',
    explanation:
      'Two holdings account for 41% of your direct equity allocation. Diversifying across 8-10 names or shifting a portion to an index fund would reduce single-stock risk.',
    confidence: 82,
  },
  {
    id: 'i4',
    type: 'warning',
    title: 'Emergency fund is below the recommended 6-month buffer',
    explanation:
      'Your emergency fund goal is 90% funded, but at your current monthly expenses, 6 months of buffer would need roughly ₹60,000 more. Consider pausing lower-priority goal contributions until this is topped up.',
    confidence: 74,
  },
  {
    id: 'i5',
    type: 'opportunity',
    title: 'Gold allocation has room within your target band',
    explanation:
      'Gold currently makes up 14% of your portfolio against a 10-15% target band for your risk profile. A Sovereign Gold Bond tranche could be added opportunistically without breaching the band.',
    confidence: 68,
  },
  {
    id: 'i6',
    type: 'allocation',
    title: 'Bond duration is short relative to your horizon',
    explanation:
      'Your bond holdings average under 3 years of duration while your longest goal is 24 years out. A longer-duration allocation could improve expected returns without materially increasing risk.',
    confidence: 71,
  },
]

export const MOCK_REBALANCE_SUGGESTIONS = [
  {
    id: 'r1',
    action: 'Reduce',
    category: 'stock' as const,
    detail: 'Direct Equity Basket is 22% of your portfolio, above the 15% ceiling for a moderate risk profile.',
    impact: 'high' as const,
  },
  {
    id: 'r2',
    action: 'Increase',
    category: 'mutual_fund' as const,
    detail: 'Equity mutual fund exposure is below your target band — consider a SIP top-up of ₹3,000/month.',
    impact: 'medium' as const,
  },
  {
    id: 'r3',
    action: 'Reallocate',
    category: 'savings' as const,
    detail: 'Idle savings balance has sat unused for 90+ days — move a portion into a liquid fund.',
    impact: 'low' as const,
  },
]

export const MOCK_PRODUCTS: FinancialProduct[] = [
  { id: 'p1', name: 'ArthIQ High-Yield Savings', issuer: 'IDFC First Bank', category: 'savings', expectedReturnMin: 6.5, expectedReturnMax: 7.0, riskLevel: 'low', minInvestment: 0, lockInMonths: 0, liquidity: 'high', tags: ['No lock-in'] },
  { id: 'p2', name: '1-Year Fixed Deposit', issuer: 'HDFC Bank', category: 'fd', expectedReturnMin: 7.1, expectedReturnMax: 7.1, riskLevel: 'low', minInvestment: 5000, lockInMonths: 12, liquidity: 'medium', tags: ['Guaranteed'] },
  { id: 'p3', name: '5-Year Recurring Deposit', issuer: 'SBI', category: 'rd', expectedReturnMin: 6.8, expectedReturnMax: 6.8, riskLevel: 'low', minInvestment: 500, lockInMonths: 60, liquidity: 'medium', tags: ['Disciplined saving'] },
  { id: 'p4', name: 'Nifty 50 Index Fund', issuer: 'UTI Mutual Fund', category: 'mutual_fund', expectedReturnMin: 11, expectedReturnMax: 14, riskLevel: 'moderate', minInvestment: 500, lockInMonths: 0, liquidity: 'high', tags: ['Passive', 'Large-cap'] },
  { id: 'p5', name: 'Flexi Cap Growth Fund', issuer: 'Parag Parikh', category: 'mutual_fund', expectedReturnMin: 13, expectedReturnMax: 17, riskLevel: 'high', minInvestment: 1000, lockInMonths: 0, liquidity: 'high', tags: ['Active', 'Multi-cap'] },
  { id: 'p6', name: 'Sovereign Gold Bond', issuer: 'RBI', category: 'gold', expectedReturnMin: 8, expectedReturnMax: 10, riskLevel: 'moderate', minInvestment: 5000, lockInMonths: 96, liquidity: 'low', tags: ['Tax-free on maturity'] },
  { id: 'p7', name: 'Gold ETF', issuer: 'Nippon India', category: 'etf', expectedReturnMin: 7, expectedReturnMax: 9, riskLevel: 'moderate', minInvestment: 500, lockInMonths: 0, liquidity: 'high', tags: ['Exchange-traded'] },
  { id: 'p8', name: '10-Year Government Bond', issuer: 'Government of India', category: 'bond', expectedReturnMin: 7.2, expectedReturnMax: 7.2, riskLevel: 'low', minInvestment: 1000, lockInMonths: 120, liquidity: 'medium', tags: ['Sovereign guarantee'] },
  { id: 'p9', name: 'Blue-Chip Equity Basket', issuer: 'ArthIQ Curated', category: 'stock', expectedReturnMin: 12, expectedReturnMax: 18, riskLevel: 'high', minInvestment: 10000, lockInMonths: 0, liquidity: 'high', tags: ['Direct equity'] },
]
