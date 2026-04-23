import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Layers, Search } from 'lucide-react'
import { seedOutcomesAndTools } from '../lib/firebase'
import { outcomes } from '../lib/seedData'

export default function Home() {
  const [seeding, setSeeding] = useState(false)
  const [seeded, setSeeded] = useState(false)

  const handleGenesisSeed = async () => {
    setSeeding(true)
    try {
      await seedOutcomesAndTools()
      setSeeded(true)
      setTimeout(() => setSeeding(false), 1000)
    } catch (error) {
      console.error('Seeding error:', error)
      setSeeding(false)
    }
  }

  return (
    <div className="space-y-24 pb-24">
      {/* Hero */}
      <div className="pt-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 bg-clip-text text-transparent">
              Curated Stacks
            </span>
            <br />
            <span className="text-zinc-600">for Elite Builders</span>
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            Discover the best app stacks and tool combinations to launch your next project. Curated by GlobalWiz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link
              to="/stacks"
              className="px-8 py-4 bg-zinc-900 text-white font-semibold rounded-xl hover:bg-zinc-800 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Layers size={20} />
              Explore Stacks
            </Link>
            <Link
              to="/tools"
              className="px-8 py-4 border border-zinc-200 text-zinc-900 font-semibold rounded-xl hover:bg-zinc-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Search size={20} />
              Browse Tools
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Outcomes Preview */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-zinc-900">What do you want to build?</h2>
            <p className="text-zinc-600">Choose a goal and we'll show you the perfect stack</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {outcomes.map((outcome) => (
              <Link
                key={outcome.id}
                to={`/stacks?outcome=${outcome.id}`}
                className="group p-6 border border-zinc-200 rounded-xl hover:border-zinc-900 hover:bg-zinc-50 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-zinc-900 group-hover:text-zinc-700">{outcome.name}</h3>
                    <p className="text-sm text-zinc-600 mt-1">{outcome.description}</p>
                  </div>
                  <Zap size={20} className="text-zinc-900 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>

      {/* GENESIS SYNC Button */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.button
          onClick={handleGenesisSeed}
          disabled={seeding || seeded}
          className={`w-full py-4 rounded-xl font-semibold transition-all ${
            seeded
              ? 'bg-green-100 text-green-700 cursor-default'
              : seeding
                ? 'bg-zinc-900 text-white opacity-75'
                : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
          }`}
        >
          {seeded ? '✓ Database Seeded' : seeding ? 'Syncing...' : 'GENESIS SYNC (Admin)'}
        </motion.button>
      </div>

      {/* Features */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Layers,
              title: '10 Proven Stacks',
              description: 'Hand-picked combinations of the best tools for each outcome.',
            },
            {
              icon: Search,
              title: '22 Curated Tools',
              description: 'The actual tools used by successful founders and makers.',
            },
            {
              icon: Zap,
              title: 'Ready to Launch',
              description: 'Each stack has a detailed workflow to get you started fast.',
            },
          ].map((feature) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3"
            >
              <feature.icon className="w-12 h-12 text-zinc-900" />
              <h3 className="text-lg font-semibold text-zinc-900">{feature.title}</h3>
              <p className="text-zinc-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
