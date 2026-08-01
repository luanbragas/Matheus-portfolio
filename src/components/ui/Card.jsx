import { cn } from '../../utils/cn'

export function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl p-6',
        hover && 'hover:border-white/15 hover:bg-white/6 transition-all duration-300 cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
