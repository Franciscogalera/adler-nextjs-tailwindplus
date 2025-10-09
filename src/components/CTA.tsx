export default function CTA() {
  return (
    <div className="bg-primary-800">
      <div className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
            Ihre Steuererklärung in professionellen Händen
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg/8 text-pretty text-white">
            Sparen Sie Zeit und maximieren Sie Ihre Steuerersparnis. Unsere erfahrenen Steuerberater 
            kümmern sich um alles – von A bis Z.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#kontakt"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-primary-800 shadow-xs hover:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Jetzt Beratung anfragen
            </a>
            <a href="#leistungen" className="text-sm/6 font-semibold text-white">
              Unsere Leistungen
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}