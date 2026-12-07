const progress = [
  { id: 'application', title: 'Application for Scholarship' },
  { id: 'documents', title: 'Submission of Documents', message: 'Pending' },
  { id: 'screening', title: 'CI Screening', message: 'Awaiting document submission' },
  { id: 'letter', title: 'Issuance of Letter', message: 'Awaiting issuance' },
  { id: 'allowance', title: 'Claiming of Allowance', message: 'Schedule to be announced' },
]

const overviewFields = [
  ['applicationType', 'Application Type'],
  ['scholarshipType', 'Scholarship Type'],
  ['status', 'Record Status'],
  ['course', 'Course'],
  ['yearLevel', 'Year Level'],
  ['semester', 'Semester'],
  ['schoolYear', 'School Year'],
  ['school', 'School'],
  ['units', 'Units'],
  ['gwa', 'SWA/GWA'],
]

const dateLabel = new Intl.DateTimeFormat('en-PH', { dateStyle: 'long' })

export function Overview({ submission }) {
  if (!submission) {
    return <>
      <h1 className="text-2xl font-bold">Student Overview</h1>
      <section className="space-y-3 rounded-xl border border-portal-line bg-portal-sky p-5">
        <p>No application saved.</p>
        <a href="#apply" className="portal-button">Apply now!</a>
      </section>
    </>
  }

  const { record, number, submittedAt } = submission
  const name = [record.firstName, record.middleName, record.lastName].filter(Boolean).join(' ')

  return <>
    <h1 className="text-2xl font-bold">Student Overview</h1>
    <section aria-label="Application summary" className="space-y-4 rounded-[15px] border border-portal-line bg-portal-sky p-4">
      <dl className="flex flex-wrap justify-between gap-3">
        <div>
          <dt className="text-sm text-neutral-700">Application Number</dt>
          <dd className="text-lg font-bold">{number}</dd>
        </div>
        <div className="text-right">
          <dt className="text-sm text-neutral-700">Application Status</dt>
          <dd className="inline-block rounded border border-amber-400 bg-amber-200 px-3 py-0.5 text-xs font-bold uppercase text-amber-900">Pending</dd>
        </div>
      </dl>
      <div>
        <h2 className="break-words text-xl font-bold sm:text-2xl">{name}</h2>
        <p className="break-all text-neutral-700">{record.email}</p>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-4">
        {overviewFields.map(([field, label]) => (
          <div key={field} className="min-w-0">
            <dt className="text-sm text-neutral-700">{label}</dt>
            <dd className="break-words text-sm font-bold uppercase">{record[field] || '—'}</dd>
          </div>
        ))}
      </dl>
      <a href="#record" className="portal-button w-full">View my Application</a>
    </section>
    <section className="mt-4">
      <h2 className="mb-2 text-lg font-bold">My Progress</h2>
      <ol className="grid">
        {progress.map(({ id, title, message }, index) => {
          const completed = index === 0
          const next = index === 1
          const marker = completed ? 'border-green-600 text-green-700' : next ? 'border-amber-400 text-amber-800' : 'border-neutral-300 text-neutral-600'
          return <li key={id} className="relative flex min-h-16 items-start gap-4 pb-4 last:pb-0">
            {index < progress.length - 1 && <span aria-hidden="true" className={`absolute top-9 bottom-0 left-[17px] w-0.5 ${completed ? 'bg-green-600' : 'bg-neutral-300'}`} />}
            <span aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center rounded-full border-[3px] bg-white font-bold ${marker}`}>{index + 1}</span>
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-neutral-700">{completed ? `Completed on ${dateLabel.format(submittedAt)}` : message}</p>
            </div>
          </li>
        })}
      </ol>
    </section>
  </>
}
