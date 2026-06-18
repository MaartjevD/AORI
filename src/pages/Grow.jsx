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
    tips: [
      'Keep every promise you make to yourself',
      'Notice your inner dialogue',
      'Take one small brave action each day',
      'Expand your comfort zone slowly and consistently',
    ],
    logs: [
      {
        id: 'confidence-log-1',
        date: '14 Jun 2025',
        text: 'Spoke up first in the team meeting. Said exactly what I thought.',
      },
      {
        id: 'confidence-log-2',
        date: '7 Jun 2025',
        text: 'Started a conversation with a stranger at the coffee shop. My hands were shaking but I did it.',
      },
      {
        id: 'confidence-log-3',
        date: '2 Jun 2025',
        text: 'Did everything I said I would do today. Small but meaningful.',
      },
    ],
  },
  {
    id: 'releasing-control',
    title: 'Releasing Control',
    subtitle: 'Trust the flow',
    description: 'Learning to find peace in uncertainty and trust the flow of life.',
    entries: 1,
    lastUpdated: '10 Jun 2025',
    tips: [
      'Pause before trying to fix everything',
      'Name what is outside your control',
      'Choose one thing you can soften around',
    ],
    logs: [
      {
        id: 'control-log-1',
        date: '10 Jun 2025',
        text: 'Let someone else choose the plan today. It felt uncomfortable, but also freeing.',
      },
    ],
  },
  {
    id: 'creative-confidence',
    title: 'Creative Confidence',
    subtitle: 'Trust your expression',
    description: 'Making space for playful experiments and small creative rituals.',
    entries: 2,
    lastUpdated: '8 Jun 2025',
    tips: [
      'Create before judging the result',
      'Spend 15 minutes experimenting',
      'Share one imperfect thing',
    ],
    logs: [
      {
        id: 'creative-log-1',
        date: '8 Jun 2025',
        text: 'Made a rough sketch without deleting it halfway through.',
      },
      {
        id: 'creative-log-2',
        date: '5 Jun 2025',
        text: 'Tried a new layout just because it felt exciting.',
      },
    ],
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
