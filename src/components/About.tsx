export default function About() {
  return (
    <div className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <div className="max-w-4xl">
          <p className="text-base/7 font-semibold text-primary-700">Über uns</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl">
            Ihre verlässlichen Partner in allen Steuerfragen
          </h1>
          <p className="mt-6 text-xl/8 text-balance text-gray-700">
            Seit über 15 Jahren begleiten wir Unternehmen und Privatpersonen durch das komplexe deutsche Steuerrecht. 
            Mit Expertise, Vertrauen und persönlicher Betreuung sorgen wir dafür, dass Sie sich auf Ihr Geschäft 
            konzentrieren können.
          </p>
        </div>
        <section className="mt-20 grid grid-cols-1 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
          <div className="lg:pr-8">
            <h2 className="text-2xl font-semibold tracking-tight text-pretty text-gray-900">Unsere Mission</h2>
            <p className="mt-6 text-base/7 text-gray-600">
              Wir verstehen, dass Steuern oft kompliziert und zeitaufwändig sind. Deshalb haben wir es uns zur Aufgabe 
              gemacht, Ihnen diese Last abzunehmen. Mit unserer langjährigen Erfahrung und dem Fokus auf persönliche 
              Betreuung schaffen wir Klarheit und Sicherheit in allen steuerlichen Angelegenheiten.
            </p>
            <p className="mt-8 text-base/7 text-gray-600">
              Unser Team aus qualifizierten Steuerberatern bleibt stets auf dem neuesten Stand der Gesetzgebung und 
              nutzt moderne Technologien, um Ihnen den bestmöglichen Service zu bieten. Dabei vergessen wir nie den 
              menschlichen Aspekt – denn Vertrauen ist die Basis jeder erfolgreichen Beratung.
            </p>
          </div>
          <div className="pt-16 lg:row-span-2 lg:-mr-16 xl:mr-auto">
            <div className="-mx-8 grid grid-cols-2 gap-4 sm:-mx-16 sm:grid-cols-4 lg:mx-0 lg:grid-cols-2 xl:gap-8">
              <div className="aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
                <img
                  alt="Professionelle Steuerberaterin im Gespräch"
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?&auto=format&fit=crop&crop=center&w=560&h=560&q=90"
                  className="block size-full object-cover"
                />
              </div>
              <div className="-mt-8 aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 lg:-mt-40">
                <img
                  alt="Professionelle Beratung"
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?&auto=format&fit=crop&crop=center&w=560&h=560&q=90"
                  className="block size-full object-cover"
                />
              </div>
              <div className="aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
                <img
                  alt="Moderne Büroausstattung"
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?&auto=format&fit=crop&crop=center&w=560&h=560&q=90"
                  className="block size-full object-cover"
                />
              </div>
              <div className="-mt-8 aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 lg:-mt-40">
                <img
                  alt="Professionelle Beratung und Vertrauen"
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?&auto=format&fit=crop&crop=center&w=560&h=560&q=90"
                  className="block size-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="max-lg:mt-16 lg:col-span-1">
            <p className="text-base/7 font-semibold text-gray-500">Unsere Erfolge</p>
            <hr className="mt-6 border-t border-gray-200" />
            <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              <div className="flex flex-col gap-y-2 border-b border-dotted border-gray-200 pb-4">
                <dt className="text-sm/6 text-gray-600">Jahre Erfahrung</dt>
                <dd className="order-first text-6xl font-semibold tracking-tight text-gray-900">
                  <span>15</span>+
                </dd>
              </div>
              <div className="flex flex-col gap-y-2 border-b border-dotted border-gray-200 pb-4">
                <dt className="text-sm/6 text-gray-600">Zufriedene Mandanten</dt>
                <dd className="order-first text-6xl font-semibold tracking-tight text-gray-900">
                  <span>850</span>+
                </dd>
              </div>
              <div className="flex flex-col gap-y-2 max-sm:border-b max-sm:border-dotted max-sm:border-gray-200 max-sm:pb-4">
                <dt className="text-sm/6 text-gray-600">Steuererklärungen p.a.</dt>
                <dd className="order-first text-6xl font-semibold tracking-tight text-gray-900">
                  <span>1.2</span>K
                </dd>
              </div>
              <div className="flex flex-col gap-y-2">
                <dt className="text-sm/6 text-gray-600">Ø Steuerersparnis</dt>
                <dd className="order-first text-6xl font-semibold tracking-tight text-gray-900">
                  <span>2.8</span>K€
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </div>
  )
}