import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Grow from './pages/Grow'
import Home from './pages/Home'
import Identity from './pages/Identity'
import Journal from './pages/Journal'
import Reflect from './pages/Reflect'

export default function App() {
  return (
    <Routes>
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
