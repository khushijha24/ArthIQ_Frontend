import { LogoMark } from './logo-mark'

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas">
      <div className="flex flex-col items-center gap-3">
        <div className="animate-pulse">
          <LogoMark size={36} />
        </div>
        <div className="h-0.5 w-24 overflow-hidden rounded-full bg-surface-raised">
          <div className="h-full w-1/3 rounded-full bg-signal animate-[loader-slide_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  )
}
