export default function ScholarshipCard({ title, date, image, href, isDocument = false }) {
  return (
    <a href={href} className="flex min-w-0 items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 hover:border-portal-line">
      <img src={image} alt="" className={isDocument ? 'w-12 sm:w-16' : 'w-20 rounded object-cover sm:w-28'} />
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-neutral-600">{date}</p>
        {isDocument && <span className="portal-link mt-2 inline-block text-sm">View requirements</span>}
      </div>
    </a>
  )
}
