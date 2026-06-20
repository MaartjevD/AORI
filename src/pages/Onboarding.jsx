import { useState } from 'react'
import { saveUserProfile } from '../components/userProfile'

const orbLogo = new URL('../images/orbLogo.svg', import.meta.url).href

export default function Onboarding({ onComplete }) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [email, setEmail] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const profile = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      birthDate,
      email: email.trim(),
      createdAt: new Date().toISOString(),
    }

    if (!profile.firstName || !profile.lastName || !profile.birthDate || !profile.email) return

    saveUserProfile(profile)
    onComplete()
  }

  return (
    <div className="min-h-screen bg-[#f6f2ee] px-3 py-4 text-[#251612]">
      <div className="mx-auto flex h-[min(874px,calc(100vh-2rem))] w-full max-w-[402px] overflow-hidden rounded-[34px] border border-stone-200 bg-[#fffaf5] shadow-xl shadow-stone-300/50">
        <main className="min-h-0 flex-1 overflow-y-auto bg-[linear-gradient(160deg,#FFFBF5_0%,#FFF0DE_36%,#FFE2C5_66%,#FAD39A_100%)] px-6 pb-8 pt-10">
          <header className="text-center">
            <img
              src={orbLogo}
              alt=""
              className="mx-auto h-[132px] w-[132px] object-contain drop-shadow-[0_18px_35px_rgba(232,104,61,0.18)]"
              aria-hidden="true"
            />
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c47745]">
              Welcome to AORI
            </p>
            <h1 className="mt-3 font-['Playfair_Display'] text-[36px] font-semibold leading-none">
              Let&apos;s begin
            </h1>
            <p className="mx-auto mt-3 max-w-[280px] text-sm leading-6 text-[#8f7b72]">
              Your space for reflection, growth and becoming more yourself.
            </p>
          </header>

          <form onSubmit={handleSubmit} className="mt-9 space-y-4">
            <Field label="Name" value={firstName} onChange={setFirstName} placeholder="Maartje" autoComplete="given-name" />
            <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Jansen" autoComplete="family-name" />
            <Field label="Birth date" value={birthDate} onChange={setBirthDate} type="date" autoComplete="bday" />
            <Field label="Email" value={email} onChange={setEmail} placeholder="you@example.com" type="email" autoComplete="email" />

            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-[16px] bg-[#e9793f] text-[14px] font-bold text-white shadow-[0_12px_24px_rgba(181,87,42,0.18)] transition active:scale-[0.99]"
            >
              Start AORI
            </button>
          </form>
        </main>
      </div>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  autoComplete,
}) {
  return (
    <label className="block">
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#c28b4a]">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        autoComplete={autoComplete}
        required
        className="mt-2 h-12 w-full rounded-[16px] border border-[#ead8ca] bg-white/80 px-4 text-[14px] text-[#5f5149] outline-none placeholder:text-[#b7a99b] focus:border-[#e9793f] focus:bg-white"
      />
    </label>
  )
}
