export default function Home() {
  return (
    <main className="min-h-full bg-[#fff0b8] px-5 py-8 text-zinc-950">
      <section className="flex min-h-[520px] flex-col items-center justify-center gap-6 text-center">
        <img
          src="/logo.png"
          alt="AORI logo"
          className="h-28 w-28 rounded-full object-cover shadow-md"
        />
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">AORI</p>
          <h1 className="text-3xl font-semibold leading-tight">Home</h1>
          <p className="mx-auto max-w-[280px] text-sm leading-6 text-zinc-700">
            Deze pagina is klaar voor je home componenten.
          </p>
        </div>
      </section>
    </main>
  )
}
