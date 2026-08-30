import {
  PiggyBank,
  Landmark,
  LineChart,
  TrendingUp,
  Scroll,
  BarChart3,
  Coins,
  Banknote,
} from 'lucide-react'
import type { ProductCategory } from '@/types/finance'

export const CATEGORY_META: Record<
  ProductCategory,
  { label: string; icon: typeof PiggyBank; color: string }
> = {
  savings: { label: 'Savings', icon: PiggyBank, color: 'var(--color-signal)' },
  fd: { label: 'Fixed Deposit', icon: Landmark, color: 'var(--color-intel)' },
  rd: { label: 'Recurring Deposit', icon: Banknote, color: '#B4B6FF' },
  mutual_fund: { label: 'Mutual Fund', icon: LineChart, color: 'var(--color-signal)' },
  stock: { label: 'Stocks', icon: TrendingUp, color: 'var(--color-alert)' },
  bond: { label: 'Bonds', icon: Scroll, color: 'var(--color-intel)' },
  etf: { label: 'ETF', icon: BarChart3, color: '#8CF0CE' },
  gold: { label: 'Gold', icon: Coins, color: 'var(--color-gold)' },
}
