import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Bookmark, ExternalLink } from 'lucide-react'
import { stacks, tools, outcomes } from '../lib/seedData'
import ToolCard from '../components/ToolCard'
import { useAuth } from '../components/AuthProvider'
import { saveStack, deleteStack, loadUserStacks } from '../lib/firebase'

export default function StackDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [isSaved, setIsSaved] = useState(false)

  const stack = stacks.find((s) => s.id === id)
  const outcome = stack ? outcomes.find((o) => o.id === stack.outcome_id) : null
  const stackTools = stack ? tools.filter((t) => stack.tool_ids.includes(t.id)) : []

  useEffect(() => {
    if (user && stack) {
      loadUserStacks(user.uid).then((saved) => {
        setIsSaved(saved.some((s) => s.stackId === stack.id))
      })
    }
  }, [user, stack])

  if (!stack || !outcome) {
    return (
      <div className="pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <p className="text-zinc-600 text-lg">Stack not found</p>
      </div>
    )
  }

  const handleSave = async () => {
    if (!user) {
      alert('Please sign in to save stacks')
      return
    }

    try {
      if (isSaved) {
        await deleteStack(user.uid, stack.id)
      } else {
        await saveStack(user.uid, stack.id)
      }
      setIsSaved(!isSaved)
    } catch (error) {
      console.error('Error saving stack:', error)
    }
  }

  const difficultyColor = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-yellow-100 text-yellow-700',
    expert: 'bg-red-100 text-red-700',
  }

  return (
    <div className="pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-12">
      <motion.button
        onClick={() => navigate(-1)}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors mb-8"
      >
        <ArrowLeft size={20} />
        Back
      </motion.button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-4">
            <Link
              to={`/stacks?outcome=${outcome.id}`}
              className="text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              {outcome.name}
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900">{stack.name}</h1>
            <p className="text-lg text-zinc-600">{stack.description}</p>

            <div className="flex flex-wrap gap-3 pt-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${difficultyColor[stack.difficulty]}`}>
                {stack.difficulty} Difficulty
              </span>
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-zinc-100 text-zinc-700">
                {stack.monetization_type}
              </span>
            </div>
          </div>
          <button
            onClick={handleSave}
            className={`p-4 rounded-xl transition-colors flex-shrink-0 ${
              isSaved ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            <Bookmark size={24} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </motion.div>

      {/* Workflow Steps */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-6">
        <h2 className="text-2xl font-bold text-zinc-900">How It Works</h2>
        <div className="space-y-4">
          {stack.workflow_steps.map((step, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center text-sm font-semibold">
                {idx + 1}
              </div>
              <p className="text-zinc-700 pt-1">{step}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tools in Stack */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-6">
        <h2 className="text-2xl font-bold text-zinc-900">{stack.tool_ids.length} Tools in This Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stackTools.map((tool, idx) => (
            <ToolCard key={tool.id} tool={tool} index={idx} />
          ))}
        </div>
      </motion.div>

      {/* Get Started */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-zinc-900 text-white rounded-2xl p-8 space-y-4"
      >
        <h2 className="text-2xl font-bold">Ready to Build?</h2>
        <p className="text-zinc-300">Start with the first tool in this stack and follow the workflow steps above.</p>
        {stackTools.length > 0 && (
          <a
            href={stackTools[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-900 font-semibold rounded-lg hover:bg-zinc-100 transition-colors"
          >
            Get Started with {stackTools[0].name}
            <ExternalLink size={18} />
          </a>
        )}
      </motion.div>
    </div>
  )
}
