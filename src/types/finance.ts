// Central domain types for ArthIQ.
// These mirror the shape the backend/ML team should return from the REST
// and FastAPI services — see README.md "Contract for Backend / ML Team".

export type ProductCategory =
  | 'savings'
  | 'fd'
  | 'rd'
  | 'mutual_fund'
  | 'stock'
  | 'bond'
  | 'etf'
  | 'gold'

export type RiskLevel = 'low' | 'moderate' | 'high'

export interface FinancialProduct {
  id: string
  name: string
  issuer: string
  category: ProductCategory
  expectedReturnMin: number // annualized %
  expectedReturnMax: number // annualized %
  riskLevel: RiskLevel
  minInvestment: number
  lockInMonths: number
  liquidity: 'high' | 'medium' | 'low'
  tags?: string[]
}

export interface PortfolioHolding {
  id: string
  productId: string
  productName: string
  category: ProductCategory
  investedAmount: number
  currentValue: number
  allocationPercent: number
}

export interface Goal {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  targetDate: string // ISO date
  monthlyContribution: number
  priority: 'low' | 'medium' | 'high'
  expectedReturnPercent?: number // annualized %, used for client-side projection
}

export interface AIInsight {
  id: string
  type: 'risk' | 'allocation' | 'opportunity' | 'warning'
  title: string
  explanation: string
  confidence: number // 0-100
}

export interface RiskProfile {
  score: number // 0-100
  level: RiskLevel
  horizonYears: number
}
