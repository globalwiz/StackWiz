import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { tools } from '../lib/seedData'
import ToolCard from '../components/ToolCard'

const PLATFORMS = ['All', 'Mac', 'Android', 'Web', 'API', 'iOS', 'Windows', 'Discord', 'Self-hosted', 'EU']

export default function Tools() {
  const [search, setSearch] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('All')

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase()) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()))

      const matchesPlatform =
        selectedPlatform === 'All' || tool.platforms.includes(selectedPlatform as any)

      return matchesSearch && matchesPlatform
    })
  }, [search, selectedPlatform])

  return (
    <div className="pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900">The Tool Registry</h1>
        <p className="text-zinc-600 text-lg">22 of the best tools for builders, makers, and entrepreneurs</p>
      </motion.div>

      {/* Search */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
        <input
          type="text"
          placeholder="Search tools by name, description, or tags..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-zinc-200 rounded-xl focus:border-zinc-900 focus:outline-none transition-colors"
        />
      </motion.div>

      {/* Platform Filter */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="space-y-3">
        <p className="text-sm font-semibold text-zinc-600 uppercase tracking-wider">Filter by Platform</p>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((platform) => (
            <button
              key={platform}
              onClick={() => setSelectedPlatform(platform)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedPlatform === platform
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Results */}
      {filteredTools.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <p className="text-sm text-zinc-600">
            Showing {filteredTools.length} of {tools.length} tools
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool, idx) => (
              <ToolCard key={tool.id} tool={tool} index={idx} />
            ))}
          </div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <p className="text-zinc-600 text-lg mb-4">No tools found matching your search.</p>
          <button
            onClick={() => {
              setSearch('')
              setSelectedPlatform('All')
            }}
            className="text-zinc-900 font-semibold hover:text-zinc-700 transition-colors"
          >
            Clear filters
          </button>
        </motion.div>
      )}
    </div>
  )
}
