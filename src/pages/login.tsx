import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import { AuthLayout } from '@/components/auth/auth-layout'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/store/auth-store'

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginForm = z.infer<typeof loginSchema>

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useAuthStore((s) => s.login)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })

  // MOCK: wire this to POST /api/auth/login once the backend endpoint exists.
  // See README.md "Contract for Backend / ML Team" for the expected payload.
  const onSubmit = async (data: LoginForm) => {
    await new Promise((r) => setTimeout(r, 600))
    login({ name: data.email.split('@')[0], email: data.email })
    toast.success('Welcome back!')
    const redirectTo = (location.state as { from?: string } | null)?.from ?? '/app'
    navigate(redirectTo, { replace: true })
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to see your unified financial picture.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="pl-9"
              {...register('email')}
            />
          </div>
          {errors.email && <p className="text-xs text-alert">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link to="/forgot-password" className="text-xs text-signal hover:underline">
              Forgot?
            </Link>
          </div>
          <div className="relative">
            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="pl-9"
              {...register('password')}
            />
          </div>
          {errors.password && <p className="text-xs text-alert">{errors.password.message}</p>}
        </div>

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in…' : 'Log in'} <ArrowRight size={16} />
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink-muted">
        Don't have an account?{' '}
        <Link to="/signup" className="text-signal hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </AuthLayout>
  )
}
