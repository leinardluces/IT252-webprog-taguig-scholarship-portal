import { useState } from 'react'
import { announcements, checklist, documents, notifications, payments } from '../data/scholarships'
import Hero from './Hero'
import ScholarshipCard from './ScholarshipCard'
import { Overview } from './StudentOverview'

const peso = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 })

function CardGrid({ items, isDocument }) {
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(({ id, ...item }) => <ScholarshipCard key={id} {...item} isDocument={isDocument} />)}
  </div>
}

function CardSection({ title, href, items, isDocument }) {
  return <section className="space-y-3">
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <a className="portal-link" href={href}>View All<span className="sr-only"> {title}</span></a>
    </div>
    <CardGrid items={items} isDocument={isDocument} />
  </section>
}

export function Home({ submission }) {
  return <>
    {submission ? <Overview submission={submission} /> : <Hero applicationHref="#apply" />}
    <CardSection title="Announcement" href="#announcements" items={announcements} />
    <CardSection title="Requirements" href="#requirements" items={documents} isDocument />
  </>
}

function CopyButton({ label, text }) {
  const [message, setMessage] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('Copied!')
    } catch {
      setMessage('Clipboard unavailable.')
    }
  }

  return <div className="flex flex-wrap items-center gap-3">
    <button type="button" className="portal-button" onClick={copy}>{label}</button>
    <span role="status" className="text-sm">{message}</span>
  </div>
}

export function Announcements() {
  return <>
    <h1 className="page-title">Announcements</h1>
    {announcements.map(({ id, title, date, image, source }) => (
      <article key={id} className="portal-panel space-y-3">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-neutral-600">{date}</p>
        <a href={image} target="_blank" rel="noreferrer" className="block w-fit">
          <img src={image} alt="Schedule of Submission announcement. Open the full-size image." className="max-h-[600px] rounded object-contain" />
        </a>
        <div className="flex flex-wrap items-center gap-4">
          <a href={source} target="_blank" rel="noreferrer" className="portal-link">View on Facebook</a>
          <CopyButton label="Copy link" text={window.location.href} />
        </div>
      </article>
    ))}
  </>
}

export function Requirements({ query, onQueryChange }) {
  const matches = documents.filter(({ title }) => title.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <h1 className="page-title">Requirements</h1>
    <label className="block max-w-sm font-medium">
      Search requirements
      <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} className="portal-input mt-2" placeholder="e.g. How to Apply" />
    </label>
    <CardGrid items={matches} isDocument />
    <p role="status" className={matches.length ? 'sr-only' : 'text-neutral-600'}>
      {matches.length ? `${matches.length} results` : 'No requirements match your search.'}
    </p>
  </>
}

export function SubmissionRequirements() {
  const intro = 'Prepare two sets. Set 1 contains certified copies and photocopies for submission. Set 2 contains original documents for verification.'
  const reminder = 'Bring both document sets on your assigned submission date. Arrange all documents in the specified order.'
  return <>
    <a href="#requirements" className="portal-link w-fit">← Requirements</a>
    <div><h1 className="page-title">Submission Requirements</h1><p className="mt-1 text-neutral-600">1st Semester · S.Y. 2026–2027</p></div>
    <p>{intro}</p>
    <ol className="grid list-decimal gap-3 pl-6">
      {checklist.map(({ id, title, text }) => <li key={id} className="portal-panel"><h2 className="font-semibold">{title}</h2><p>{text}</p></li>)}
    </ol>
    <p className="rounded-lg bg-portal-sky p-4">{reminder}</p>
    <CopyButton label="Copy requirements" text={[intro, ...checklist.map(({ title, text }) => `${title}\n${text}`), reminder].join('\n\n')} />
  </>
}

export function Notifications({ preferences }) {
  const [importantOnly, setImportantOnly] = useState(false)
  const items = notifications.filter(({ id, important }) => preferences[id] && (!importantOnly || important))
  return <>
    <h1 className="page-title">Notifications</h1>
    <div className="flex gap-2" aria-label="Filter notifications" role="group">
      {[{ label: 'All', value: false }, { label: 'Important', value: true }].map(({ label, value }) => (
        <button type="button" key={label} aria-pressed={importantOnly === value} onClick={() => setImportantOnly(value)} className={`rounded-full border border-portal-line px-4 py-1 ${importantOnly === value ? 'bg-portal-blue text-white' : 'bg-white'}`}>{label}</button>
      ))}
    </div>
    {items.length === 0 && <p role="status">No notifications in this view.</p>}
    <ul className="grid gap-3">
      {items.map(({ id, title, date, text, href }) => (
        <li key={id} className="portal-panel">
          <h2 className="font-semibold">{href ? <a className="portal-link" href={href}>{title}</a> : title}</h2>
          <p className="my-1">{text}</p><p className="text-sm text-neutral-600">{date}</p>
        </li>
      ))}
    </ul>
  </>
}

export function Disbursement() {
  return <>
    <h1 className="page-title">Disbursement</h1>
    <section className="rounded-xl border border-portal-line bg-portal-sky p-6">
      <h2 className="font-semibold">Total Disbursement</h2>
      <p className="my-2 text-3xl font-bold text-portal-blue">{peso.format(payments.reduce((total, { amount }) => total + amount, 0))}</p>
      <p className="text-sm">{payments.length} applications</p>
    </section>
    <h2 className="text-xl font-semibold text-portal-blue">History</h2>
    <ul className="grid gap-3">
      {payments.map(({ id, amount, date }) => (
        <li key={id} className="portal-panel flex flex-wrap items-center justify-between gap-3">
          <div><p className="font-semibold text-portal-blue">+{peso.format(amount)}</p><p className="text-sm">Application No. {id}</p></div>
          <p className="text-sm text-neutral-600">{date}</p>
        </li>
      ))}
    </ul>
  </>
}
