import { useState } from 'react'
import { Navigate } from 'react-router'
import { useAuthViewModel } from '@/viewmodels/useAuthViewModel'

export default function LoginPage() {
  const vm = useAuthViewModel()
  const [phone, setPhone] = useState('')

  // Covers both cases: a successful login (state flips to true) and a
  // returning user who is already logged in.
  if (vm.isLoggedIn) return <Navigate to="/posts" replace />

  function handleChange(e) {
    setPhone(e.target.value)
    if (vm.error) vm.clearError()
  }

  function handleSubmit(e) {
    e.preventDefault()
    vm.login(phone)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-900">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-semibold tracking-tight">Log in</h1>
        <p className="mt-1 text-sm text-slate-600">Enter your phone number to continue.</p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={handleChange}
              placeholder="+254712345678"
              aria-invalid={Boolean(vm.error)}
              aria-describedby={vm.error ? 'phone-error' : 'phone-hint'}
              className={`mt-1 w-full rounded-md border bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                vm.error ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {vm.error ? (
              <p id="phone-error" role="alert" className="mt-1 text-sm text-red-700">
                {vm.error}
              </p>
            ) : (
              <p id="phone-hint" className="mt-1 text-xs text-slate-500">
                Include the country code. Demo number: +254712345678
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={vm.submitting}
            className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {vm.submitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>
      </div>
    </main>
  )
}