import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Grow from './pages/Grow'
import Home from './pages/Home'
import Identity from './pages/Identity'
import Journal from './pages/Journal'
import { loadUserProfile } from './components/userProfile'
import Onboarding from './pages/Onboarding'
import Reflect from './pages/Reflect'

export default function App() {
  const [hasProfile, setHasProfile] = useState(() => Boolean(loadUserProfile()))

  if (!hasProfile) {
    return (
      <Routes>
        <Route path="/onboarding" element={<Onboarding onComplete={() => setHasProfile(true)} />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/onboarding" element={<Navigate to="/" replace />} />
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="reflect" element={<Reflect />} />
        <Route path="grow" element={<Grow />} />
        <Route path="journal" element={<Journal />} />
        <Route path="identity" element={<Identity />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
