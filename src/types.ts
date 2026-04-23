export interface Outcome {
  id: string
  name: string
  description: string
}

export interface Tool {
  id: string
  name: string
  category: string
  pricing_model: 'free' | 'freemium' | 'paid'
  globalwiz_score: number
  url: string
  description: string
  use_cases: string[]
  platforms: ('Mac' | 'Android' | 'Web' | 'API' | 'iOS' | 'Windows' | 'Discord' | 'Self-hosted' | 'EU')[]
  integrations: string[]
  tags: string[]
  region_tags: string[]
  source: 'Direct' | 'GitHub' | 'Product Hunt'
}

export interface Stack {
  id: string
  name: string
  outcome_id: string
  difficulty: 'beginner' | 'intermediate' | 'expert'
  monetization_type: string
  tool_ids: string[]
  description: string
  workflow_steps: string[]
}

export interface SavedStack {
  id: string
  userId: string
  stackId: string
  savedAt: string
}

export interface AIResponse {
  actions: Array<{
    type: string
    [key: string]: any
  }>
  analysis: {
    estimatedValueIncrease?: number
    estimatedCost?: number
    roi?: number
    explanation: string
    suggestions: string[]
    costBreakdown?: Record<string, number>
  }
}

export interface User {
  uid: string
  email: string
  displayName?: string
  photoURL?: string
  createdAt: string
}
