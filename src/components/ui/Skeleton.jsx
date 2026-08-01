import { cn } from '../../utils/cn'

export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('skeleton rounded-lg', className)}
      {...props}
    />
  )
}

export function ProjectCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/6">
      <Skeleton className="aspect-video w-full" />
      <div className="px-4 py-3">
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  )
}
