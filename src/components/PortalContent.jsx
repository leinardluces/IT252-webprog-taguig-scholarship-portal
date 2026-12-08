import { useState } from 'react'
import { announcements, checklist, documents, notifications, payments } from '../data/scholarships'
import Hero from './Hero'
import BackLink from './BackLink'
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
    <BackLink />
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

export function Notifications({ preferences, readById, onReadChange, onSelect }) {
  const [importantOnly, setImportantOnly] = useState(false)
  const items = notifications.filter(({ id, important }) => preferences[id] && (!importantOnly || important))
  return <>
    <h2 id="notification-heading" className="text-lg font-semibold text-portal-blue">Notifications</h2>
    <div className="flex gap-2" aria-label="Filter notifications" role="group">
      <button type="button" aria-pressed={!importantOnly} onClick={() => setImportantOnly(false)} className={`rounded-full border border-portal-line px-4 py-1 ${importantOnly ? 'bg-white' : 'bg-portal-blue text-white'}`}>All</button>
      <button type="button" aria-pressed={importantOnly} onClick={() => setImportantOnly(true)} className={`rounded-full border border-brand px-4 py-1 ${importantOnly ? 'bg-brand-dark text-white' : 'bg-white text-brand-dark hover:bg-red-50'}`}>Important</button>
    </div>
    {items.length === 0 && <p role="status">No notifications in this view.</p>}
    <ul className="grid gap-3">
      {items.map(({ id, title, date, text, href, important }) => {
        const read = Boolean(readById[id])
        const cardClass = `relative rounded-lg border border-neutral-200 p-3 ${read ? 'bg-white' : 'bg-neutral-50'}`
        const actionClass = 'block w-full rounded text-left after:absolute after:inset-0 after:rounded-lg'
        const content = <>
          <span className={`block text-black ${read ? 'font-medium' : 'font-bold'}`}>{title}</span>
          <span className="my-1 block text-sm">{text}</span>
          <span className="block text-xs text-neutral-600">{date}</span>
        </>
        return (
          <li key={id} className={cardClass}>
            {href ? (
              <a className={actionClass} href={href} onClick={() => { onReadChange(id, true); onSelect() }}>{content}</a>
            ) : (
              <button type="button" className={`${actionClass} disabled:cursor-default`} disabled={read} onClick={() => onReadChange(id, true)}>{content}</button>
            )}
            <div className="mt-2 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded-full px-2 py-0.5 text-xs ${read ? 'bg-neutral-100 text-neutral-700' : 'bg-portal-sky font-semibold text-portal-blue'}`}>{read ? 'Read' : 'Unread'}</span>
                {important && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-brand-dark">Important</span>}
              </div>
              {read && (
              <button
                type="button"
                className="portal-link relative z-10 py-1 text-xs"
                aria-label={`Mark ${title} as unread`}
                onClick={() => onReadChange(id, false)}
              >
                Mark as unread
              </button>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  </>
}

export function Disbursement() {
  return <>
    <h1 className="text-2xl font-bold">Disbursement</h1>
    <section className="relative flex min-h-[150px] items-center overflow-hidden rounded-[10px] border border-[#dcc460] bg-[#eedc8f] px-5 py-6 sm:px-7">
      <div className="relative z-10">
        <h2 className="text-lg font-bold">Total Disbursement</h2>
        <p className="my-1 text-[32px] font-extrabold">{peso.format(payments.reduce((total, { amount }) => total + amount, 0))}</p>
        <p className="text-neutral-700">{payments.length} {payments.length === 1 ? 'application' : 'applications'}</p>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -right-4 -bottom-8 h-[140px] w-[170px] opacity-30 sm:opacity-100">
        <span className="absolute -top-4 left-1 h-12 w-[150px] -skew-y-[14deg] rounded-t-[16px] border-[10px] border-[#8e7620]" />
        <span className="absolute inset-0 rounded-[16px] border-[10px] border-[#8e7620] bg-[#eedc8f]" />
      </div>
    </section>
    <h2 className="text-2xl font-bold">History</h2>
    <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
      {payments.map(({ id, amount, date }) => (
        <li key={id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-4 sm:px-5">
          <div>
            <p className="text-xl font-medium text-[#2e6b2e]">+{peso.format(amount)}</p>
            <p className="text-xs">Application No. <strong>{id}</strong></p>
          </div>
          <p className="text-[13px]">{date}</p>
        </li>
      ))}
    </ul>
  </>
}
