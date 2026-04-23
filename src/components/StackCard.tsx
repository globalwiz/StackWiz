import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Bookmark } from 'lucide-react'
import type { Stack } from '../types'

interface StackCardProps {
  stack: Stack
  isSaved?: boolean
  onSave?: () => void
}

export default function StackCard({ stack, isSaved, onSave }: StackCardProps) {
  const difficultyColor = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-yellow-100 text-yellow-700',
    expert: 'bg-red-100 text-red-700',
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group bg-white border border-zinc-200 rounded-2xl p-6 hover:border-zinc-900 hover:shadow-lg transition-all overflow-hidden"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-zinc-900">{stack.name}</h3>
            <p className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">{stack.monetization_type}</p>
          </div>
          {onSave && (
            <button
              onClick={onSave}
              className={`p-2 rounded-lg transition-colors ${
                isSaved ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              <Bookmark size={20} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          )}
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed">{stack.description}</p>

        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${difficultyColor[stack.difficulty]}`}>
            {stack.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-zinc-100">
          <span className="text-xs text-zinc-500">{stack.tool_ids.length} tools</span>
          <Link
            to={`/stacks/${stack.id}`}
            className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 group-hover:gap-3 transition-all"
          >
            View Stack <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
