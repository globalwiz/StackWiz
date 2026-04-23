import React, { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { stacks, outcomes } from '../lib/seedData'
import StackCard from '../components/StackCard'
import { useAuth } from '../components/AuthProvider'
import { saveStack, loadUserStacks, deleteStack } from '../lib/firebase'

export default function Stacks() {
  const [searchParams] = useSearchParams()
  const [savedStackIds, setSavedStackIds] = useState<Set<string>>(new Set())
  const { user } = useAuth()
  const selectedOutcome = searchParams.get('outcome')

  React.useEffect(() => {
    if (user) {
      loadUserStacks(user.uid).then((stacks) => {
        setSavedStackIds(new Set(stacks.map((s) => s.stackId)))
      })
    }
  }, [user])

  const filteredStacks = useMemo(() => {
    if (!selectedOutcome) return stacks
    return stacks.filter((s) => s.outcome_id === selectedOutcome)
  }, [selectedOutcome])

  const handleSaveStack = async (stackId: string) => {
    if (!user) {
      alert('Please sign in to save stacks')
      return
    }

    try {
      if (savedStackIds.has(stackId)) {
        await deleteStack(user.uid, stackId)
        setSavedStackIds((prev) => {
          const next = new Set(prev)
          next.delete(stackId)
          return next
        })
      } else {
        await saveStack(user.uid, stackId)
        setSavedStackIds((prev) => new Set(prev).add(stackId))
      }
    } catch (error) {
      console.error('Error saving stack:', error)
    }
  }

  const currentOutcome = selectedOutcome ? outcomes.find((o) => o.id === selectedOutcome) : null

  return (
    <div className="pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900">
          {currentOutcome ? currentOutcome.name : 'All Stacks'}
        </h1>
        <p className="text-zinc-600 text-lg max-w-2xl mx-auto">
          {currentOutcome ? currentOutcome.description : 'Explore 10 proven stacks for every goal'}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStacks.map((stack) => (
          <StackCard
            key={stack.id}
            stack={stack}
            isSaved={savedStackIds.has(stack.id)}
            onSave={() => handleSaveStack(stack.id)}
          />
        ))}
      </div>

      {filteredStacks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-zinc-600 text-lg">No stacks found for this outcome.</p>
        </div>
      )}
    </div>
  )
}
