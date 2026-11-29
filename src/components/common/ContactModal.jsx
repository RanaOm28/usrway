import { useEffect, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { openContactForm } from './openContactForm'

function ContactModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [industry, setIndustry] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const handleOpen = (event) => {
      setIndustry(event.detail?.industry || '')
      setSubmitted(false)
      setIsOpen(true)
    }

    window.addEventListener('usrway-open-contact', handleOpen)
    return () => window.removeEventListener('usrway-open-contact', handleOpen)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const handleSubmit = (event) => {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(
      `USRWAY Enquiry - ${form.get('industry') || 'Industrial Machinery'}`
    )
    const body = encodeURIComponent(
      [
        `Name: ${form.get('name')}`,
        `Company: ${form.get('company')}`,
        `Phone: ${form.get('phone')}`,
        `Email: ${form.get('email')}`,
        `Industry: ${form.get('industry')}`,
        '',
        `Requirement:${'\n'}${form.get('message')}`,
      ].join('\n')
    )

    setSubmitted(true)
    window.location.href = `mailto:usrteam03@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => openContactForm()}
          className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-white shadow-2xl transition hover:-translate-y-1 hover:bg-blue-600"
          aria-label="Open contact enquiry form"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {isOpen && (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-form-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false)
      }}
    >
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5 md:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Send an enquiry
            </p>
            <h2 id="contact-form-title" className="mt-2 text-2xl font-semibold text-gray-900 md:text-3xl">
              How can USRWAY help?
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200"
            aria-label="Close contact form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 px-6 py-6 md:grid-cols-2 md:px-8 md:py-8">
          <label className="text-sm font-semibold text-gray-800">
            Your Name *
            <input
              name="name"
              required
              autoComplete="name"
              placeholder="Enter your name"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="text-sm font-semibold text-gray-800">
            Company Name
            <input
              name="company"
              autoComplete="organization"
              placeholder="Your company"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="text-sm font-semibold text-gray-800">
            Phone Number *
            <input
              name="phone"
              required
              type="tel"
              autoComplete="tel"
              placeholder="+91 XXXXX XXXXX"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="text-sm font-semibold text-gray-800">
            Email Address *
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          <label className="text-sm font-semibold text-gray-800 md:col-span-2">
            Industry *
            <select
              name="industry"
              required
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Select an industry</option>
              <option>Pharmaceutical Machinery</option>
              <option>Plastic & Woven Machinery</option>
              <option>SPM & Industrial Automation</option>
              <option>Textile Machinery</option>
              <option>Other / Custom Requirement</option>
            </select>
          </label>

          <label className="text-sm font-semibold text-gray-800 md:col-span-2">
            Your Requirement *
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell us about the machine, application, quantity, or project..."
              className="mt-2 w-full resize-y rounded-xl border border-gray-200 px-4 py-3 font-normal outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </label>

          {submitted && (
            <p className="text-sm text-blue-700 md:col-span-2">
              Your email application will open with the enquiry details.
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-700 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-800 md:col-span-2"
          >
            Send Enquiry
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
      )}
    </>
  )
}

export default ContactModal
