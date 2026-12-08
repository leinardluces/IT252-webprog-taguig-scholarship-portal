export default function BackLink({ href = '#home' }) {
  return <a href={href} className="portal-link w-fit"><span aria-hidden="true">← </span>Back</a>
}
