import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import HomeScreen from '../components/HomeScreen'
import { loadGrowthScores } from '../components/growthScores'
import { loadUserProfile } from '../components/userProfile'

const journeys = [
  {
    id: 'building-confidence',
    title: 'Building Confidence',
    subtitle: 'Trust your voice',
    description: 'Rewiring the belief that your voice matters and your instincts can be trusted.',
    entries: 3,
    lastUpdated: '14 Jun 2025',
  },
  {
    id: 'releasing-control',
    title: 'Releasing Control',
    subtitle: 'Trust the flow',
    description: 'Learning to find peace in uncertainty and trust the flow of life.',
    entries: 1,
    lastUpdated: '10 Jun 2025',
  },
  {
    id: 'creative-confidence',
    title: 'Creative Confidence',
    subtitle: 'Trust your expression',
    description: 'Making space for playful experiments and small creative rituals.',
    entries: 2,
    lastUpdated: '8 Jun 2025',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [scores, setScores] = useState(() => loadGrowthScores())
  const [profile] = useState(() => loadUserProfile())

  function handleNavigate(tab) {
    navigate(tab === 'home' ? '/' : `/${tab}`)
  }

  return (
    <HomeScreen
      onNavigate={handleNavigate}
      journeys={journeys}
      focusJourneyId="building-confidence"
      scores={scores}
      onScoresChange={setScores}
      firstName={profile?.firstName}
    />
  )
}
