import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { Announcements, Disbursement, Home, Notifications, Requirements, SubmissionRequirements } from './components/PortalContent'
import { ApplicationForm, Record } from './components/Application'
import { Overview } from './components/StudentOverview'
import { AuthPage, Profile, Settings } from './components/Account'

import { createDemoAccounts } from './data/demoAccounts'

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'disbursement', label: 'Disbursement' },
]

function currentPage() {
  return window.location.hash.slice(1) || 'home'
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [submitAccount] = useState(createDemoAccounts)
  const [query, setQuery] = useState('')
  const [submission, setSubmission] = useState(null)
  const record = submission?.record ?? null
  const [profile, setProfile] = useState({})
  const [preferences, setPreferences] = useState({ review: true, announcement: true, schedule: true })

  useEffect(() => {
    function navigate() {
      setPage(currentPage())
      window.scrollTo(0, 0)
      document.getElementById('portal-main')?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  function saveApplication(application) {
    const metadata = submission ?? {
      number: String(1000000 + Math.floor(Math.random() * 9000000)),
      submittedAt: new Date(),
    }
    setSubmission({ ...metadata, record: application })
    window.location.hash = page === 'edit' ? 'record' : 'home'
  }

  const isAuthPage = ['login', 'register', 'password'].includes(page)

  const pages = {
    home: <Home submission={submission} />,
    announcements: <Announcements />,
    disbursement: <Disbursement />,
    requirements: <Requirements query={query} onQueryChange={setQuery} />,
    'submission-requirements': <SubmissionRequirements />,
    notifications: <Notifications preferences={preferences} />,
    apply: <ApplicationForm key="apply" onSave={saveApplication} />,
    edit: record ? <ApplicationForm key="edit" record={record} onSave={saveApplication} editing /> : <Record record={null} />,
    record: <Record record={record} />,
    overview: <Overview submission={submission} />,
    profile: <Profile profile={profile} onSave={setProfile} />,
    settings: <Settings preferences={preferences} onPreferenceChange={(id, enabled) => setPreferences((current) => ({ ...current, [id]: enabled }))} />,
    login: <AuthPage key="login" page="login" onSubmit={submitAccount} />,
    register: <AuthPage key="register" page="register" onSubmit={submitAccount} />,
    password: <AuthPage key="password" page="password" onSubmit={submitAccount} />,
  }

  return <>
    <a href="#portal-main" onClick={(event) => { event.preventDefault(); document.getElementById('portal-main').focus() }} className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">Skip to main content</a>
    {!isAuthPage && <Navbar key={page} page={page} links={navigation} />}
    <main id="portal-main" tabIndex={-1} className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-5 focus:outline-none sm:px-[30px] sm:py-[30px]">
      {Object.hasOwn(pages, page) ? pages[page] : <><h1 className="page-title">Page unavailable</h1><a className="portal-link w-fit" href="#home">Return home</a></>}
    </main>
  </>
}
