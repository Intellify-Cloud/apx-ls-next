'use client'

import { useState } from 'react'
import { siteContent } from '../../lib/data'

export default function ContactFormSection() {
  const { contactPage } = siteContent
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-[#081f37] relative overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px pointer-events-none"
        style={{ background: 'linear-gradient(to right, transparent, rgba(247,141,30,0.2), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-[900px] mx-auto">
          <div>
            <span className="font-mono text-xs text-[#f78d1e] tracking-widest uppercase mb-4 block">{contactPage.socialTitle}</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight mb-4 max-w-[850px]">
              {contactPage.contactTitle}
            </h2>
            <p className="text-[16px] leading-[26px] text-on-surface-variant mb-8">
              {contactPage.contactParagraph}
            </p>

            <div className="space-y-8">
              {contactPage.contactInfo && (
                <div className="space-y-4">
                  {contactPage.contactInfo.email && (
                    <div>
                      <p className="font-mono text-xs text-zinc-500 uppercase tracking-wider">{contactPage.contactInfo.email.label}</p>
                      <a href={`mailto:${contactPage.contactInfo.email.value}`} className="text-lg text-white hover:text-[#f78d1e] transition-colors">
                        {contactPage.contactInfo.email.value}
                      </a>
                    </div>
                  )}
                  {contactPage.contactInfo.phone && (
                    <div>
                      <p className="font-mono text-xs text-zinc-500 uppercase tracking-wider">{contactPage.contactInfo.phone.label}</p>
                      <a href={`tel:${contactPage.contactInfo.phone.value.replace(/\s/g, '')}`} className="text-lg text-white hover:text-[#f78d1e] transition-colors">
                        {contactPage.contactInfo.phone.value}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <span className="font-mono text-xs text-[#f78d1e] tracking-widest uppercase mb-4 block">{contactPage.formTitle}</span>

            {submitted ? (
              <div className="p-6 rounded-xl border border-[#f78d1e]/30 bg-[#f78d1e]/10">
                <p className="text-[#f78d1e] font-medium">Thank you for your message! We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
                      {contactPage.labels.name}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={contactPage.labels.namePlaceholder}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#f78d1e]/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
                      {contactPage.labels.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={contactPage.labels.emailPlaceholder}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#f78d1e]/50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
                    {contactPage.labels.subject}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={contactPage.labels.subjectPlaceholder}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#f78d1e]/50 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">
                    {contactPage.labels.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={contactPage.labels.messagePlaceholder}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-[#f78d1e]/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#f78d1e] text-[#081f37] text-[16px] leading-[24px] font-semibold rounded-lg transition-all duration-200 hover:bg-[#e07b12] hover:shadow-amber-btn relative z-10"
                >
                  {contactPage.labels.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

