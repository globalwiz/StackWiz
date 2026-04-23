import { motion } from 'framer-motion'
import { ExternalLink, Star } from 'lucide-react'
import type { Tool } from '../types'

interface ToolCardProps {
  tool: Tool
  index?: number
}

export default function ToolCard({ tool, index = 0 }: ToolCardProps) {
  const pricingColor = {
    free: 'bg-green-100 text-green-700',
    freemium: 'bg-blue-100 text-blue-700',
    paid: 'bg-purple-100 text-purple-700',
  }

  return (
    <motion.a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      className="group bg-white border border-zinc-200 rounded-2xl p-6 hover:border-zinc-900 hover:shadow-lg transition-all hover:scale-105 cursor-pointer"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-zinc-900">{tool.name}</h3>
            <p className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">{tool.category}</p>
          </div>
          <div className="flex items-center gap-1">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold text-zinc-900">{tool.globalwiz_score}</span>
          </div>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">{tool.description}</p>

        <div className="flex flex-wrap gap-2">
          <span className={`px-2.5 py-1 rounded text-xs font-semibold capitalize ${pricingColor[tool.pricing_model]}`}>
            {tool.pricing_model}
          </span>
          {tool.platforms.length > 0 && (
            <div className="flex gap-1">
              {tool.platforms.slice(0, 2).map((platform) => (
                <span key={platform} className="px-2.5 py-1 rounded text-xs bg-zinc-100 text-zinc-700">
                  {platform}
                </span>
              ))}
              {tool.platforms.length > 2 && (
                <span className="px-2.5 py-1 rounded text-xs bg-zinc-100 text-zinc-700">
                  +{tool.platforms.length - 2}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-100 group-hover:border-zinc-200 transition-colors">
          <div className="flex flex-wrap gap-1">
            {tool.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs text-zinc-500">
                #{tag}
              </span>
            ))}
          </div>
          <ExternalLink size={16} className="text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </motion.a>
  )
}
