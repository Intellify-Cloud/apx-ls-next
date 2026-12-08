import { siteContent } from '../../../lib/data'

// Article-style layout for the 5 signs: navy page header, then one readable row per sign.
export default function SignsArticle() {
  const { fiveSigns } = siteContent

  return (
    <>
      <header className="pt-36 pb-20 md:pt-44 md:pb-24 bg-[#0c2a49]">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <p className="label-caps text-secondary font-semibold mb-4">{fiveSigns.sectionTitle}</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
            {fiveSigns.headline}
          </h1>
          <p className="text-[18px] leading-[30px] text-white/75">{fiveSigns.description}</p>
        </div>
      </header>

      <section className="bg-white">
        <ol className="max-w-[1000px] mx-auto px-6 lg:px-12 divide-y divide-[rgba(12,42,73,0.1)]">
          {fiveSigns.signs.map((sign) => (
            <li key={sign.number} className="py-14 md:py-16 grid grid-cols-1 md:grid-cols-[120px_1fr] gap-4 md:gap-8">
              <span className="font-display font-bold text-[48px] md:text-[64px] leading-none text-secondary" aria-hidden="true">
                {sign.number}
              </span>
              <div>
                <h2 className="font-display text-[26px] md:text-[32px] leading-[1.2] font-bold text-[rgb(12,42,73)] mb-6">
                  <span className="sr-only">Sign {Number(sign.number)}: </span>
                  {sign.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                  <div>
                    <h3 className="label-caps text-[rgba(12,42,73,0.5)] mb-2">What it looks like</h3>
                    <p className="text-[17px] leading-[28px] text-[rgba(12,42,73,0.75)]">{sign.looksLike}</p>
                  </div>
                  <div className="md:border-l md:border-secondary/40 md:pl-10">
                    <h3 className="label-caps text-orange-600 mb-2">How we help</h3>
                    <p className="text-[17px] leading-[28px] text-[rgb(12,42,73)]">{sign.howWeHelp}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
