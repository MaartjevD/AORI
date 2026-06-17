import { motion } from 'framer-motion'
import {
  Brain,
  Flame,
  Heart,
  Leaf,
  Mountain,
  Sparkles,
  Sun,
  Target,
  type LucideIcon,
} from 'lucide-react'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts'

export type Category =
  | 'Confidence'
  | 'Awareness'
  | 'Discipline'
  | 'Presence'
  | 'Compassion'
  | 'Courage'
  | 'Passion'
  | 'Wisdom'

type GrowthRadarProps = {
  scores: Record<Category, number>
  showTiles?: boolean
  height?: number
}

const CATEGORY_META: Record<Category, { color: string; gradient: string; icon: LucideIcon }> = {
  Confidence: { color: '#d86a36', gradient: 'linear-gradient(135deg,#F4622A,#FFB06A)', icon: Sun },
  Awareness: { color: '#9b6dd8', gradient: 'linear-gradient(135deg,#9b6dd8,#d7c0ff)', icon: Brain },
  Discipline: { color: '#6b7f4f', gradient: 'linear-gradient(135deg,#6b7f4f,#c9d99b)', icon: Target },
  Presence: { color: '#4c8f86', gradient: 'linear-gradient(135deg,#4c8f86,#aee5da)', icon: Leaf },
  Compassion: { color: '#d86f82', gradient: 'linear-gradient(135deg,#d86f82,#ffc6d2)', icon: Heart },
  Courage: { color: '#c56b3f', gradient: 'linear-gradient(135deg,#c56b3f,#f0a878)', icon: Mountain },
  Passion: { color: '#e35b45', gradient: 'linear-gradient(135deg,#e35b45,#ff9d87)', icon: Flame },
  Wisdom: { color: '#ad7b2f', gradient: 'linear-gradient(135deg,#ad7b2f,#e7c26f)', icon: Sparkles },
}

export default function GrowthRadar({ scores, showTiles = false, height = 260 }: GrowthRadarProps) {
  const radarData = Object.entries(scores).map(([subject, score]) => ({
    subject,
    score,
    fullMark: 100,
  }))

  return (
    <div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} margin={{ top: 10, right: 32, bottom: 10, left: 32 }}>
            <PolarGrid stroke="rgba(28,10,5,0.08)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 10.5,
                fill: 'rgba(28,10,5,0.52)',
                fontWeight: 500,
              }}
            />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Growth"
              dataKey="score"
              stroke="#F4622A"
              fill="#F4622A"
              fillOpacity={0.16}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {showTiles && (
        <div className="mt-5 grid grid-cols-2 gap-2">
          {(Object.entries(scores) as [Category, number][]).map(([category, score], index) => {
            const meta = CATEGORY_META[category]
            const Icon = meta.icon

            return (
              <div key={category} className="rounded-2xl bg-white/70 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-lg"
                    style={{ background: meta.gradient }}
                  >
                    <Icon className="h-[13px] w-[13px] text-white" aria-hidden="true" />
                  </div>
                  <span className="text-[13px] font-bold leading-7" style={{ color: meta.color }}>
                    {score}%
                  </span>
                </div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#f1e4da]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.06 }}
                    className="h-full rounded-full"
                    style={{ background: meta.gradient }}
                  />
                </div>
                <p className="mt-2 text-[11px] font-medium text-[#8f7b72]">{category}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
