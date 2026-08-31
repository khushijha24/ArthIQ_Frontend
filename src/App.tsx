import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'
import { ProtectedRoute } from '@/components/layout/protected-route'
import { PageLoader } from '@/components/shared/page-loader'

const AppLayout = lazy(() => import('@/components/layout/app-layout').then((m) => ({ default: m.AppLayout })))
const LandingPage = lazy(() => import('@/pages/landing').then((m) => ({ default: m.LandingPage })))
const LoginPage = lazy(() => import('@/pages/login').then((m) => ({ default: m.LoginPage })))
const SignupPage = lazy(() => import('@/pages/signup').then((m) => ({ default: m.SignupPage })))
const DashboardPage = lazy(() => import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })))
const ComparePage = lazy(() => import('@/pages/compare').then((m) => ({ default: m.ComparePage })))
const GoalsPage = lazy(() => import('@/pages/goals').then((m) => ({ default: m.GoalsPage })))
const PortfolioAnalyzerPage = lazy(() =>
  import('@/pages/portfolio').then((m) => ({ default: m.PortfolioAnalyzerPage }))
)
const SimulatorPage = lazy(() => import('@/pages/simulator').then((m) => ({ default: m.SimulatorPage })))
const InsightsPage = lazy(() => import('@/pages/insights').then((m) => ({ default: m.InsightsPage })))
const SettingsPage = lazy(() => import('@/pages/settings').then((m) => ({ default: m.SettingsPage })))
const NotFoundPage = lazy(() => import('@/pages/not-found').then((m) => ({ default: m.NotFoundPage })))

function withSuspense(el: React.ReactNode) {
  return <Suspense fallback={<PageLoader />}>{el}</Suspense>
}

const router = createBrowserRouter([
  { path: '/', element: withSuspense(<LandingPage />) },
  { path: '/login', element: withSuspense(<LoginPage />) },
  { path: '/signup', element: withSuspense(<SignupPage />) },
  {
    path: '/app',
    element: <ProtectedRoute />,
    children: [
      {
        element: withSuspense(<AppLayout />),
        children: [
          { index: true, element: withSuspense(<DashboardPage />), handle: { title: 'Dashboard', subtitle: 'Your complete financial picture' } },
          { path: 'compare', element: withSuspense(<ComparePage />), handle: { title: 'Compare Products', subtitle: 'Savings, deposits, funds, stocks, bonds, ETFs & gold' } },
          { path: 'goals', element: withSuspense(<GoalsPage />), handle: { title: 'Goal Planner', subtitle: 'Plan and track named financial goals' } },
          { path: 'portfolio', element: withSuspense(<PortfolioAnalyzerPage />), handle: { title: 'Portfolio Analyzer', subtitle: 'Deep analysis of your holdings' } },
          { path: 'simulator', element: withSuspense(<SimulatorPage />), handle: { title: 'Scenario Simulator', subtitle: 'Model what-if outcomes' } },
          { path: 'insights', element: withSuspense(<InsightsPage />), handle: { title: 'AI Insights', subtitle: 'Explainable, personalized recommendations' } },
          { path: 'settings', element: withSuspense(<SettingsPage />), handle: { title: 'Settings', subtitle: 'Profile, risk & preferences' } },
        ],
      },
    ],
  },
  { path: '*', element: withSuspense(<NotFoundPage />) },
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--color-surface-raised)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-ink)',
            fontSize: '13px',
          },
        }}
      />
    </>
  )
}

export default App
