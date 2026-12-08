import { useState } from 'react'
import sections from '../data/applicationSections.json'
import BackLink from './BackLink'

const applicationFields = sections.flatMap(({ groups }) =>
  groups.flatMap(({ fields }) => fields.map(({ name }) => name)),
)
const requiredEditFields = ['firstName', 'lastName', 'email', 'school']

export function FormField({ name, label, type = 'text', options, value = '', onChange, required, invalid }) {
  const attributes = {
    name, value, required, 'aria-invalid': invalid || undefined,
    className: 'portal-input mt-1 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-600',
    onChange: (event) => onChange(name, event.target.value),
  }
  return <label className="block text-sm font-medium">
    {label}{required && ' *'}
    {options
      ? <select {...attributes}>
          <option value="" disabled hidden>Select {label.toLowerCase()}</option>
          {value && !options.includes(value) && <option value={value} disabled>{value}</option>}
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      : <input {...attributes} type={type} />}
  </label>
}

export function ApplicationForm({ record, onSave, editing }) {
  const [values, setValues] = useState(record ?? {})
  const [openSection, setOpenSection] = useState(sections[0].title)
  const [errors, setErrors] = useState({})
  const requiredFields = editing ? requiredEditFields : applicationFields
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
    <form noValidate onSubmit={submit} className="grid gap-3">
      {sections.map(({ title, groups }) => (
        <section key={title} className="overflow-hidden rounded-lg border border-neutral-200">
          <h2>
            <button type="button" aria-expanded={openSection === title} aria-controls={`section-${title.replaceAll(' ', '-')}`} onClick={() => setOpenSection(openSection === title ? '' : title)} className="flex w-full justify-between gap-2 bg-portal-sky p-4 text-left font-semibold text-portal-blue">
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {title}
                {editing && title === 'Schools and Academic' && (
                  <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-neutral-700">Read-only</span>
                )}
              </span>
              <span aria-hidden="true">{openSection === title ? '−' : '+'}</span>
            </button>
          </h2>
          <fieldset
            aria-label={title}
            id={`section-${title.replaceAll(' ', '-')}`}
            hidden={openSection !== title}
            disabled={editing && title === 'Schools and Academic'}
            className="space-y-4 p-4 disabled:bg-neutral-50"
          >
            {editing && title === 'Schools and Academic' && (
              <p className="text-sm text-neutral-600">Academic details are read-only after submission.</p>
            )}
            {groups.map(({ title: group, fields }) => (
              <div key={group}>
                {group && <h3 className="mb-2 font-semibold text-portal-blue">{group}</h3>}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {fields.map((field) => <FormField key={field.name} {...field} value={values[field.name]} onChange={update} required={requiredFields.includes(field.name)} invalid={errors[field.name]} />)}
                </div>
              </div>
            ))}
          </fieldset>
        </section>
      ))}
      {Object.values(errors).some(Boolean) && (
        <p role="alert" className="text-brand-dark">
          {editing ? 'Enter a first name, last name, valid email address, and school.' : 'Fill in every field and enter a valid email address before saving.'}
        </p>
      )}
      <div className="flex items-center justify-end gap-4">
        <a href={editing ? '#record' : '#home'} className="portal-link">Cancel</a>
        <button type="submit" disabled={editing && !dirty} className="portal-button disabled:cursor-default disabled:opacity-50">Save Application</button>
      </div>
    </form>
  </>
}

export function Record({ record, updated }) {
  return <>
    <BackLink />
    <h1 className="page-title">My Record</h1>
    {updated && <p role="status" className="text-green-700">Application details updated successfully.</p>}
    {!record ? <p>No application saved. <a className="portal-link" href="#apply">Start your application</a>.</p> : <>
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
