import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
          !selected
            ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
            : 'bg-white/5 text-white/50 hover:bg-white/8 hover:text-white border border-white/8'
        )}
      >
        Todos
      </button>
      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => onSelect(selected === category.id ? null : category.id)}
          className={cn(
            'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
            selected === category.id
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
              : 'bg-white/5 text-white/50 hover:bg-white/8 hover:text-white border border-white/8'
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}
