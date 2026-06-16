
export default function App() {
  return (
    <main className="min-h-screen bg-[#fff0b8] px-6 py-12 text-zinc-950">
      <section className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-5xl flex-col items-center justify-center gap-8 text-center">
        <img
          src="/logo.png"
          alt="AORI logo"
          className="h-40 w-40 rounded-full object-cover shadow-lg sm:h-56 sm:w-56"
        />
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">AORI</p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">Je PWA staat klaar.</h1>
          <p className="mx-auto max-w-xl text-lg leading-8 text-zinc-700">
            Deze React app gebruikt Vite, Tailwind en een service worker zodat hij installeerbaar is.
          </p>
        </div>
      </section>
    </main>
  )
}
