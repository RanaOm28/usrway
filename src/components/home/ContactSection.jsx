import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react'
import { openContactForm } from '../common/openContactForm'

function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#0b1220] px-6 py-24 text-white md:px-12 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-blue-400" />
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
              Contact USRWAY
            </p>
          </div>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            Let&apos;s discuss your
            <span className="block font-serif font-medium italic text-blue-400">
              industrial requirements.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">
            Tell us about your machinery, spare parts, or automation project.
            Our team will help you identify the right engineering solution.
          </p>
        </div>

        <div className="grid gap-4">
          <button
            type="button"
            onClick={() => openContactForm()}
            className="flex items-center justify-between rounded-2xl bg-blue-600 px-6 py-5 text-left transition hover:bg-blue-500"
          >
            <span className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <ArrowRight size={21} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-blue-100">Start a conversation</span>
                <span className="mt-1 block font-semibold">Open Enquiry Form</span>
              </span>
            </span>
            <ArrowUpRight size={20} />
          </button>

          <a href="tel:+919586686601" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-6 py-5 transition hover:border-blue-400">
            <Phone size={21} className="text-blue-300" />
            +91 95866 86601
          </a>

          <a href="mailto:usrteam03@gmail.com" className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-6 py-5 transition hover:border-blue-400">
            <Mail size={21} className="text-blue-300" />
            usrteam03@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
