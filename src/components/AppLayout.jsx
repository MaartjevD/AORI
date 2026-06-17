import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f6f2ee] px-3 py-4 text-zinc-950">
      <div className="mx-auto flex h-[min(874px,calc(100vh-2rem))] w-full max-w-[402px] overflow-hidden rounded-[34px] border border-stone-200 bg-[#fffaf5] shadow-xl shadow-stone-300/50">
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-scroll pb-24 [scrollbar-gutter:stable]">
            <Outlet />
          </div>
          <BottomNav />
        </div>
      </div>
    </div>
  )
}
