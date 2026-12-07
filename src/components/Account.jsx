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
  password: { title: 'Change Password', fields: [email, { ...password, label: 'New Password' }, confirm], action: 'Continue' },
}

export function AuthPage({ page }) {
  const [values, setValues] = useState({})
  const [error, setError] = useState('')
  const { title, fields, action } = authPages[page]

  function submit(event) {
    event.preventDefault()
    if (page !== 'login' && values.password.length < 8) {
      setError('Use at least eight characters for the sample password.')
    } else if (page !== 'login' && values.password !== values.confirm) {
      setError('Passwords must match.')
    } else {
      window.location.hash = page === 'login' ? 'home' : 'login'
    }
  }

  return (
    <section className="portal-panel mx-auto w-full max-w-md space-y-4">
      <img src={logo} alt="" className="mx-auto size-20 object-contain" />
      <h1 className="text-center text-2xl font-semibold text-brand-dark">{title}</h1>
      <p className="text-sm text-neutral-600">This is a portal demo. Use sample credentials.</p>
      <form className="grid gap-3" onSubmit={submit}>
        {fields.map((field) => <FormField key={field.name} {...field} required value={values[field.name]} onChange={(name, value) => { setValues((current) => ({ ...current, [name]: value })); setError('') }} />)}
        {error && <p role="alert" className="text-brand-dark">{error}</p>}
        <button className="portal-button" type="submit">{action}</button>
      </form>
      {page === 'login' ? <div className="flex flex-wrap justify-between gap-2 text-sm">
        <a className="portal-link" href="#password">Forgot Password?</a>
        <a className="portal-link" href="#register">Register Here</a>
      </div> : <a className="portal-link" href="#login">Back to sign in</a>}
    </section>
  )
}

export function Profile({ profile, onSave }) {
  const [values, setValues] = useState(profile)
  const [saved, setSaved] = useState(false)
  return <>
    <h1 className="page-title">Edit Profile</h1>
    <p className="text-sm text-neutral-600">Use sample information. Profile changes last for this session.</p>
    <form className="portal-panel grid max-w-lg gap-3" onSubmit={(event) => { event.preventDefault(); onSave(values); setSaved(true) }}>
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
    <a href="#password" className="portal-link w-fit">Change Password</a>
    <section className="portal-panel space-y-3">
      <h2 className="font-semibold">Notification Settings</h2>
      <p className="text-sm text-neutral-600">Preferences apply to the demo notifications during this session.</p>
      {[{ id: 'review', label: 'Application Updates' }, { id: 'announcement', label: 'Announcements' }, { id: 'schedule', label: 'Submission Schedule' }].map(({ id, label }) => (
        <label key={id} className="flex items-center justify-between gap-4 border-t border-neutral-200 pt-3">
          {label}<input type="checkbox" checked={preferences[id]} onChange={(event) => onPreferenceChange(id, event.target.checked)} className="size-4 accent-brand" />
        </label>
      ))}
    </section>
  </>
}
