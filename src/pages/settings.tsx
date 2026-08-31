import { useState } from 'react'
import { Bell, Shield, User, SlidersHorizontal, Link2 } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RiskQuestionnaire } from '@/components/settings/risk-questionnaire'
import { MOCK_RISK_PROFILE } from '@/constants/mock-data'

const NOTIF_ITEMS = [
  { id: 'insights', label: 'New AI insights', description: 'When the AI engine finds something worth your attention' },
  { id: 'goals', label: 'Goal milestones', description: 'When a goal crosses 25/50/75/100% progress' },
  { id: 'market', label: 'Market movement alerts', description: 'Significant moves in products you hold' },
  { id: 'digest', label: 'Weekly portfolio digest', description: 'A Monday-morning summary of your portfolio' },
]

const LINKED_ACCOUNTS = [
  { id: 'a1', name: 'HDFC Bank — Savings', status: 'Connected' },
  { id: 'a2', name: 'Zerodha — Demat & Trading', status: 'Connected' },
  { id: 'a3', name: 'ICICI Prudential — Mutual Funds', status: 'Not connected' },
]

export function SettingsPage() {
  const [notifs, setNotifs] = useState<Record<string, boolean>>({
    insights: true,
    goals: true,
    market: false,
    digest: true,
  })

  return (
    <Tabs defaultValue="profile">
      <TabsList>
        <TabsTrigger value="profile">
          <span className="flex items-center gap-1.5"><User size={13} /> Profile</span>
        </TabsTrigger>
        <TabsTrigger value="risk">
          <span className="flex items-center gap-1.5"><SlidersHorizontal size={13} /> Risk Profile</span>
        </TabsTrigger>
        <TabsTrigger value="accounts">
          <span className="flex items-center gap-1.5"><Link2 size={13} /> Linked Accounts</span>
        </TabsTrigger>
        <TabsTrigger value="notifications">
          <span className="flex items-center gap-1.5"><Bell size={13} /> Notifications</span>
        </TabsTrigger>
        <TabsTrigger value="security">
          <span className="flex items-center gap-1.5"><Shield size={13} /> Security</span>
        </TabsTrigger>
      </TabsList>

      {/* Profile */}
      <TabsContent value="profile">
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Personal details</CardTitle>
            <CardDescription>Used to personalize your dashboard and reports</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="full-name">Full name</Label>
                <Input id="full-name" defaultValue="" placeholder="Full name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="" placeholder="you@example.com" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="+91 00000 00000" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pan">PAN (for tax reporting)</Label>
                <Input id="pan" placeholder="ABCDE1234F" />
              </div>
            </div>
            <div className="pt-2">
              <Button onClick={() => toast.success('Profile updated')}>Save changes</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Risk profile */}
      <TabsContent value="risk">
        <div className="mb-4 flex items-center gap-2">
          <p className="text-sm text-ink-muted">Current profile:</p>
          <Badge variant="intel" className="capitalize">
            {MOCK_RISK_PROFILE.level} · {MOCK_RISK_PROFILE.horizonYears}yr horizon
          </Badge>
        </div>
        <RiskQuestionnaire />
      </TabsContent>

      {/* Linked accounts */}
      <TabsContent value="accounts">
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Linked accounts</CardTitle>
            <CardDescription>Data sources ArthIQ pulls holdings and transactions from</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {LINKED_ACCOUNTS.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-[var(--radius-md)] border border-border-soft bg-surface-raised p-3.5"
              >
                <p className="text-sm text-ink">{a.name}</p>
                <div className="flex items-center gap-3">
                  <Badge variant={a.status === 'Connected' ? 'signal' : 'neutral'}>{a.status}</Badge>
                  <Button variant="ghost" size="sm">
                    {a.status === 'Connected' ? 'Manage' : 'Connect'}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      {/* Notifications */}
      <TabsContent value="notifications">
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Notification preferences</CardTitle>
            <CardDescription>Choose what ArthIQ should notify you about</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {NOTIF_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between py-3 border-b border-border-soft last:border-0"
              >
                <div>
                  <p className="text-sm text-ink">{item.label}</p>
                  <p className="text-xs text-ink-muted">{item.description}</p>
                </div>
                <button
                  role="switch"
                  aria-checked={notifs[item.id]}
                  onClick={() => setNotifs((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                    notifs[item.id] ? 'bg-signal' : 'bg-surface-raised border border-border'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                      notifs[item.id] ? 'translate-x-[22px]' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      {/* Security */}
      <TabsContent value="security">
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Password &amp; security</CardTitle>
            <CardDescription>Manage how you sign in and protect your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current password</Label>
              <Input id="current-password" type="password" placeholder="••••••••" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="new-password">New password</Label>
                <Input id="new-password" type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-new-password">Confirm new password</Label>
                <Input id="confirm-new-password" type="password" placeholder="••••••••" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-[var(--radius-md)] border border-border-soft bg-surface-raised p-3.5">
              <div>
                <p className="text-sm text-ink">Two-factor authentication</p>
                <p className="text-xs text-ink-muted">Add an extra layer of security to your account</p>
              </div>
              <Badge variant="neutral">Not enabled</Badge>
            </div>
            <div className="pt-2">
              <Button onClick={() => toast.success('Password updated')}>Update password</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
