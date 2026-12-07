import { useState } from 'react'
import sections from '../data/applicationSections.json'

const requiredFields = ['firstName', 'lastName', 'email', 'school']
const progress = [
  { id: 'application', title: 'Application for Scholarship' },
  { id: 'documents', title: 'Submission of Documents' },
  { id: 'screening', title: 'CI Screening' },
  { id: 'letter', title: 'Issuance of Letter' },
  { id: 'allowance', title: 'Claiming of Allowance' },
]

export function FormField({ name, label, type = 'text', options, value = '', onChange, required, invalid }) {
  const attributes = {
    name, value, required, 'aria-invalid': invalid || undefined, className: 'portal-input mt-1',
    onChange: (event) => onChange(name, event.target.value),
  }
  return <label className="block text-sm font-medium">
    {label}{required && ' *'}
    {options
      ? <select {...attributes}><option value="">Select {label.toLowerCase()}</option>{options.map((option) => <option key={option}>{option}</option>)}</select>
      : <input {...attributes} type={type} />}
  </label>
}

export function ApplicationForm({ record, onSave, editing }) {
  const [values, setValues] = useState(record ?? {})
  const [openSection, setOpenSection] = useState(sections[0].title)
  const [errors, setErrors] = useState({})
  const dirty = Object.keys(values).some((key) => (record?.[key] ?? '') !== values[key])

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: false }))
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = Object.fromEntries(requiredFields.map((name) => [name, !values[name]?.trim()]))
    nextErrors.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email?.trim() ?? '')
    const invalidSection = sections.find(({ groups }) => groups.some(({ fields }) => fields.some(({ name }) => nextErrors[name])))
    setErrors(nextErrors)
    if (invalidSection) {
      setOpenSection(invalidSection.title)
      return
    }
    onSave(Object.fromEntries(Object.entries(values).map(([name, value]) => [name, value.trim()])))
  }

  return <>
    <h1 className="page-title">{editing ? 'Edit Details' : 'Scholarship Application'}</h1>
    <p className="text-sm text-neutral-600">Use sample information. The application is kept for this session only.</p>
    <form noValidate onSubmit={submit} className="grid gap-3">
      {sections.map(({ title, groups }) => (
        <section key={title} className="overflow-hidden rounded-lg border border-neutral-200">
          <h2>
            <button type="button" aria-expanded={openSection === title} aria-controls={`section-${title.replaceAll(' ', '-')}`} onClick={() => setOpenSection(openSection === title ? '' : title)} className="flex w-full justify-between gap-2 bg-portal-sky p-4 text-left font-semibold text-portal-blue">
              {title}<span aria-hidden="true">{openSection === title ? '−' : '+'}</span>
            </button>
          </h2>
          <div id={`section-${title.replaceAll(' ', '-')}`} hidden={openSection !== title} className="space-y-4 p-4">
            {groups.map(({ title: group, fields }) => (
              <div key={group}>
                {group && <h3 className="mb-2 font-semibold text-portal-blue">{group}</h3>}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {fields.map((field) => <FormField key={field.name} {...field} value={values[field.name]} onChange={update} required={requiredFields.includes(field.name)} invalid={errors[field.name]} />)}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
      {Object.values(errors).some(Boolean) && <p role="alert" className="text-brand-dark">Enter a first name, last name, valid email address, and school.</p>}
      <div className="flex items-center justify-end gap-4">
        <a href={editing ? '#record' : '#home'} className="portal-link">Cancel</a>
        <button type="submit" disabled={editing && !dirty} className="portal-button disabled:cursor-default disabled:opacity-50">Save Application</button>
      </div>
    </form>
  </>
}

export function Record({ record }) {
  return <>
    <h1 className="page-title">My Record</h1>
    {!record ? <p>No application saved. <a className="portal-link" href="#apply">Start your application</a>.</p> : <>
      <p role="status" className="rounded-lg bg-portal-sky p-4">Application saved for this session.</p>
      {sections.map(({ title, groups }) => (
        <details key={title} className="portal-panel" open={title === sections[0].title}>
          <summary className="font-semibold text-portal-blue">{title}</summary>
          {groups.map(({ title: group, fields }) => (
            <div key={group} className="mt-4">
              {group && <h3 className="mb-2 font-medium">{group}</h3>}
              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {fields.map(({ name, label }) => <div key={name}><dt className="text-sm text-neutral-600">{label}</dt><dd className="break-words">{record[name] || '—'}</dd></div>)}
              </dl>
            </div>
          ))}
        </details>
      ))}
      <a href="#edit" className="portal-button w-fit">Edit Details</a>
    </>}
  </>
}

export function Overview({ record }) {
  return <>
    <h1 className="page-title">Student Overview</h1>
    <section className="space-y-3 rounded-xl border border-portal-line bg-portal-sky p-5">
      <h2 className="text-xl font-semibold">{record ? `${record.firstName} ${record.lastName}` : 'Scholarship Application'}</h2>
      <p>{record ? `Saved locally · ${record.school}` : 'No application saved.'}</p>
      <a href={record ? '#record' : '#apply'} className="portal-button">{record ? 'View my Application' : 'Apply now!'}</a>
    </section>
    <h2 className="text-xl font-semibold text-portal-blue">My Progress</h2>
    <ol className="grid list-decimal gap-2 pl-6">
      {progress.map(({ id, title }) => <li key={id} className="portal-panel">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-neutral-600">{id === 'application' && record ? 'Saved for this session' : 'Awaiting completion'}</p>
      </li>)}
    </ol>
  </>
}
