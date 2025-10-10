import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'

const faqs = [
  {
    question: "Wie viel kostet eine Steuererklärung?",
    answer:
      "Die Kosten für eine Steuererklärung hängen von der Komplexität Ihrer steuerlichen Situation ab. Für eine einfache Arbeitnehmer-Steuererklärung beginnen unsere Preise bei 150€. Gerne erstellen wir Ihnen ein individuelles Angebot.",
  },
  {
    question: 'Welche Unterlagen benötige ich für die Steuererklärung?',
    answer:
      'Für Ihre Steuererklärung benötigen Sie: Lohnsteuerbescheinigung, Belege für Werbungskosten, Sonderausgaben, außergewöhnliche Belastungen und je nach Situation weitere Nachweise. Wir senden Ihnen gerne eine detaillierte Checkliste zu.',
  },
  {
    question: 'Wie lange dauert die Bearbeitung meiner Steuererklärung?',
    answer:
      'In der Regel bearbeiten wir Ihre Steuererklärung innerhalb von 2-3 Wochen nach Erhalt aller erforderlichen Unterlagen. In der Hauptsaison (Februar bis Mai) kann es etwas länger dauern.',
  },
  {
    question: 'Kann ich auch kurzfristig einen Termin bekommen?',
    answer:
      "Ja, wir versuchen auch kurzfristige Termine zu ermöglichen. Rufen Sie uns einfach an oder nutzen Sie unser Online-Terminbuchungssystem. Für dringende Fälle bieten wir auch Notfall-Termine an.",
  },
  {
    question: 'Übernehmen Sie auch die Kommunikation mit dem Finanzamt?',
    answer:
      'Selbstverständlich! Wir übernehmen die komplette Kommunikation mit dem Finanzamt für Sie. Von der Einreichung bis zur Bearbeitung von Rückfragen - Sie müssen sich um nichts kümmern.',
  },
  {
    question: 'Bieten Sie auch Online-Beratung an?',
    answer:
      "Ja, wir bieten flexible Beratungstermine an - sowohl vor Ort in unserer Kanzlei als auch online per Videocall. So können wir Sie unabhängig von Ihrem Standort optimal betreuen.",
  },
]

export default function FAQ() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Häufig gestellte Fragen
          </h2>
          <dl className="mt-16 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
              <Disclosure key={faq.question} as="div" className="py-6 first:pt-0 last:pb-0">
                <dt>
                  <DisclosureButton className="group flex w-full items-start justify-between text-left text-gray-900">
                    <span className="text-base/7 font-semibold">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                      <PlusSmallIcon aria-hidden="true" className="size-6 group-data-open:hidden" />
                      <MinusSmallIcon aria-hidden="true" className="size-6 group-not-data-open:hidden" />
                    </span>
                  </DisclosureButton>
                </dt>
                <DisclosurePanel as="dd" className="mt-2 pr-12">
                  <p className="text-base/7 text-gray-600">{faq.answer}</p>
                </DisclosurePanel>
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}