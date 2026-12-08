import { siteContent } from '../../lib/data'
import Image from 'next/image'

export default function ArticlesSection() {
  const { articles } = siteContent

  return (
    <section id="articles" className="py-[96px] md:py-[128px] lg:py-[160px] bg-[#0c2a49] relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px pointer-events-none"
        style={{ background: 'linear-gradient(to right, transparent, rgba(247,141,30,0.15), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-[800px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center mb-[24px]">
          <span className="font-mono text-xs text-[#f78d1e] tracking-widest uppercase">Insights</span>
        </div>

        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white text-center tracking-tight mb-[96px] max-w-[800px] mx-auto">
          Latest Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
          {(articles || []).map((article: any, index: number) => (
            <a
              key={index}
              href={article.url || '#'}
              className="group -translate-y-1 rounded-lg overflow-hidden border border-white/[0.12] shadow-glow-sm transition-colors duration-300 hover:border-secondary/35"
              style={{ background: 'rgba(13,28,45,0.6)', backdropFilter: 'blur(8px)' }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-white mb-3 group-hover:text-[#f78d1e] transition-colors">
                  {article.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
