export default function Hero({ applicationHref }) {
  return (
    <section className="rounded-[15px] border border-portal-line bg-portal-sky px-5 py-12 text-center sm:px-12 sm:py-20">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to apply for a Scholarship?</h1>
      <p className="mt-3">Start your application and complete the required information.</p>
      <a className="portal-button mt-5 text-lg" href={applicationHref}>Apply now!</a>
    </section>
  )
}
