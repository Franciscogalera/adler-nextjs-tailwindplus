export default function SecondCTA() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <h2 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
          Maximieren Sie Ihre Steuerersparnis.<br />Starten Sie noch heute.
        </h2>
        <div className="mt-10 flex items-center gap-x-6">
          <a
            href="#kontakt"
            className="rounded-md bg-primary-800 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700"
          >
            Jetzt starten
          </a>
          <a href="#leistungen" className="text-sm/6 font-semibold text-gray-900">
            Mehr erfahren <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  )
}