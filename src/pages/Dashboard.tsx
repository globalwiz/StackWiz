import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LogIn } from 'lucide-react'
import { useAuth } from '../components/AuthProvider'
import { loginWithGoogle, loadUserStacks } from '../lib/firebase'
import { stacks } from '../lib/seedData'
import StackCard from '../components/StackCard'

export default function Dashboard() {
  const { user } = useAuth()
  const [userStacks, setUserStacks] = useState<typeof stacks>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadUserStacks(user.uid)
        .then((saved) => {
          const stackIds = new Set(saved.map((s) => s.stackId))
          setUserStacks(stacks.filter((s) => stackIds.has(s.id)))
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [user])

  if (!user) {
    return (
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <h1 className="text-4xl font-bold text-zinc-900">My Stacks</h1>
          <p className="text-zinc-600 text-lg">Sign in to save and manage your favorite stacks</p>
        </motion.div>

        <motion.button
          onClick={() => loginWithGoogle()}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-8 py-4 bg-zinc-900 text-white font-semibold rounded-xl hover:bg-zinc-800 transition-colors inline-flex items-center gap-2"
        >
          <LogIn size={20} />
          Sign In with Google
        </motion.button>
      </div>
    )
  }

  return (
    <div className="pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <h1 className="text-4xl font-bold text-zinc-900">My Stacks</h1>
        <p className="text-zinc-600">Stacks you've saved and want to explore</p>
      </motion.div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-zinc-600">Loading your stacks...</p>
        </div>
      ) : userStacks.length > 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userStacks.map((stack) => (
            <StackCard key={stack.id} stack={stack} isSaved={true} />
          ))}
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 space-y-4">
          <p className="text-zinc-600 text-lg">You haven't saved any stacks yet</p>
          <Link
            to="/stacks"
            className="inline-block px-6 py-3 bg-zinc-900 text-white font-semibold rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Explore Stacks
          </Link>
        </motion.div>
      )}
    </div>
  )
}
