import { cn } from '../../utils/cn'

const colors = {
  indigo: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  pink: 'bg-pink-500/15 text-pink-400 border-pink-500/20',
  amber: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  blue: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  red: 'bg-red-500/15 text-red-400 border-red-500/20',
  default: 'bg-white/5 text-white/60 border-white/10',
}

export function Badge({ children, color = 'default', className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        colors[color] || colors.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
