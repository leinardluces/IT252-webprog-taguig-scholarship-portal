import { useState } from 'react'
import logo from '../assets/logo.png'
import { FormField } from './Application'

const email = { name: 'email', label: 'Email Address', type: 'email' }
const username = { name: 'username', label: 'Username' }
const password = { name: 'password', label: 'Password', type: 'password' }
const confirm = { name: 'confirm', label: 'Confirm Password', type: 'password' }
const authPages = {
  login: { title: 'Welcome', fields: [email, password], action: 'Continue' },
  register: { title: 'Create Account', fields: [email, username, password, confirm], action: 'Create Account' },
  password: { title: 'Change Password', fields: [email, { ...password, name: 'currentPassword', label: 'Current Password' }, { ...password, label: 'New Password' }, confirm], action: 'Continue' },
  'forgot-password': { title: 'Forgot Password', fields: [email, { ...password, label: 'New Password' }, confirm], action: 'Reset Password' },
}

export function AuthPage({ page, onSubmit }) {
  const [values, setValues] = useState({})
  const [error, setError] = useState('')
  const { title, fields, action } = authPages[page]

  function submit(event) {
    event.preventDefault()
    const message = onSubmit(page, values)
    setError(message)
    if (!message) window.location.hash = page === 'login' ? 'home' : 'login'
  }

  return (
    <section className="portal-panel mx-auto w-full max-w-md space-y-4">
      <img src={logo} alt="" className="mx-auto size-20 object-contain" />
      <h1 className="text-center text-2xl font-semibold text-brand-dark">{title}</h1>
      <form className="grid gap-3" onSubmit={submit}>
        {fields.map((field) => <FormField key={field.name} {...field} required value={values[field.name]} onChange={(name, value) => { setValues((current) => ({ ...current, [name]: value })); setError('') }} />)}
        {error && <p role="alert" className="text-brand-dark">{error}</p>}
        <button className="portal-button" type="submit">{action}</button>
      </form>
      {page === 'login' ? <div className="flex flex-wrap justify-between gap-2 text-sm">
        <a className="portal-link" href="#forgot-password">Forgot Password?</a>
        <a className="portal-link" href="#register">Register Here</a>
      </div> : (
        <a className="portal-link" href={page === 'password' ? '#settings' : '#login'}>
          {page === 'password' ? 'Back to Settings' : 'Back to sign in'}
        </a>
      )}
    </section>
  )
}

export function Profile({ profile, onSave }) {
  const [values, setValues] = useState(profile)
  const [saved, setSaved] = useState(false)
  const initials = profile.username?.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase()
  return <>
    <h1 className="page-title">Edit Profile</h1>
    <p className="text-sm text-neutral-600">Use sample information. Profile changes last for this session.</p>
    <form className="portal-panel mx-auto grid w-full max-w-lg gap-3" onSubmit={(event) => { event.preventDefault(); onSave(values); setSaved(true) }}>
      <div className="mb-2 grid justify-items-center gap-1 border-b border-neutral-200 pb-4 text-center">
        <div aria-hidden="true" className="relative mb-2 grid size-16 place-items-center overflow-hidden rounded-full bg-portal-sky text-xl font-semibold text-portal-blue">
          {initials || <span className="absolute top-3 left-1/2 size-4 -translate-x-1/2 rounded-full bg-current after:absolute after:top-5 after:left-1/2 after:h-5 after:w-8 after:-translate-x-1/2 after:rounded-t-full after:bg-current" />}
        </div>
        {profile.username && <p className="max-w-full wrap-break-word font-semibold">{profile.username}</p>}
        {profile.email && <p className="max-w-full wrap-break-word text-sm text-neutral-600">{profile.email}</p>}
      </div>
      {[username, email, { name: 'phone', label: 'Phone Number', type: 'tel' }].map((field) => (
        <FormField key={field.name} {...field} value={values[field.name]} onChange={(name, value) => { setValues((current) => ({ ...current, [name]: value })); setSaved(false) }} />
      ))}
      <button type="submit" className="portal-button w-fit">Save Changes</button>
      {saved && <p role="status">Profile saved for this session.</p>}
    </form>
  </>
}

export function Settings({ preferences, onPreferenceChange }) {
  return <>
    <h1 className="page-title">Settings</h1>
    <section className="portal-panel space-y-3">
      <h2 className="font-semibold">Notification Settings</h2>
      <p className="text-sm text-neutral-600">Preferences apply to the demo notifications during this session.</p>
      {[{ id: 'review', label: 'Application Updates' }, { id: 'announcement', label: 'Announcements' }, { id: 'schedule', label: 'Submission Schedule' }].map(({ id, label }) => (
        <label key={id} className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-3">
          {label}<input type="checkbox" checked={preferences[id]} onChange={(event) => onPreferenceChange(id, event.target.checked)} className="size-4 accent-brand" />
        </label>
      ))}
    </section>
    <section className="portal-panel space-y-3">
      <h2 className="font-semibold">Privacy</h2>
      <a href="#password" className="portal-link block border-t border-neutral-200 pt-3">Change Password</a>
    </section>
  </>
}
