import { GoogleGenAI } from '@google/genai'
import type { AIResponse } from '../types'

export async function callGemini(prompt: string): Promise<AIResponse> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('Add your VITE_GEMINI_API_KEY to .env.local to enable AI features.')
  }

  const ai = new GoogleGenAI({ apiKey })
  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-lite',
    contents: prompt,
  })

  const text = response.text ?? ''
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('AI returned an unrecognised format.')

  try {
    return JSON.parse(jsonMatch[0]) as AIResponse
  } catch {
    throw new Error('AI response could not be parsed. Please try again.')
  }
}
