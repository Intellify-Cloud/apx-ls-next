import Image from 'next/image'

interface ImageLeftTextRightSectionProps {
  title: string
  text: string
  image: string
  imageAlt: string
  ctaText?: string
  ctaLink?: string
}

export default function ImageLeftTextRightSection({
  title,
  text,
  image,
  imageAlt,
  ctaText,
  ctaLink,
}: ImageLeftTextRightSectionProps) {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-[#0e2f51] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.08]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(247,141,30,0.15) 0%, transparent 70%)', filter: 'blur(20px)' }}
              aria-hidden="true"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="font-mono text-xs text-[#f78d1e] tracking-widest uppercase mb-4 block">Our Process</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight mb-6">
              {title}
            </h2>
            <p className="text-zinc-400 text-[16px] leading-[26px] mb-8">
              {text}
            </p>
            {ctaText && ctaLink && (
              <a
                href={ctaLink}
                className="inline-flex items-center px-6 py-3 bg-[#f78d1e] text-[#081f37] text-[16px] leading-[24px] font-semibold rounded-lg transition-all duration-200 hover:bg-[#e07b12] hover:shadow-[#f78d1e]/50 relative z-10"
              >
                {ctaText}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}





