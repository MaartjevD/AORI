import { useState } from 'react'
import GrowScreen from '../components/GrowScreen'

const initialJourneys = [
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

export default function Grow() {
  const [journeys, setJourneys] = useState(initialJourneys)
  const [focusJourneyId, setFocusJourneyId] = useState(initialJourneys[0].id)

  return (
    <GrowScreen
      journeys={journeys}
      setJourneys={setJourneys}
      focusJourneyId={focusJourneyId}
      onSetFocus={setFocusJourneyId}
    />
  )
}
