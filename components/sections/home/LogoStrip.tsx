import Image from 'next/image'
import { siteContent } from '../../../lib/data'

// Quiet social-proof strip: small label + scrolling client logos, no heading or cards.
export default function LogoStrip() {
  const logos = [...siteContent.clients.list, ...siteContent.clients.list]

  return (
    <section id="clients" className="py-12 md:py-14 bg-white overflow-hidden" aria-label="Clients">
      <p className="label-caps text-center text-[rgba(12,42,73,0.5)] mb-8">Trusted by teams at</p>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 md:w-32 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 md:w-32 bg-gradient-to-l from-white to-transparent" />
        <ul className="flex animate-scroll items-center gap-12 md:gap-16">
          {logos.map((client, index) => (
            <li key={index} className="shrink-0" aria-hidden={index >= siteContent.clients.list.length}>
              {/* Strip images are pre-trimmed and normalised to equal visual weight at 128px tall, trimmed to width: fixed height + auto width keeps gaps even */}
              <Image
                src={client.logo.replace('/assets/clients/', '/assets/clients/strip/').replace(/\.(jpg|jpeg|webp)$/i, '.png')}
                alt={client.title}
                width={320}
                height={128}
                className="h-[52px] md:h-[64px] w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
