import type { Category } from './GrowthRadar'

export const GROWTH_SCORES_KEY = 'aori-growth-scores'

export const DEFAULT_GROWTH_SCORES: Record<Category, number> = {
  Confidence: 28,
  Awareness: 42,
  Discipline: 35,
  Presence: 20,
  Compassion: 55,
  Courage: 15,
  Passion: 38,
  Wisdom: 30,
}

export function loadGrowthScores(): Record<Category, number> {
  if (typeof window === 'undefined') return DEFAULT_GROWTH_SCORES

  try {
    const stored = window.localStorage.getItem(GROWTH_SCORES_KEY)
    if (!stored) return DEFAULT_GROWTH_SCORES

    return {
      ...DEFAULT_GROWTH_SCORES,
      ...JSON.parse(stored),
    }
  } catch {
    return DEFAULT_GROWTH_SCORES
  }
}

export function saveGrowthScores(scores: Record<Category, number>) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(GROWTH_SCORES_KEY, JSON.stringify(scores))
}
