import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { openContactForm } from './openContactForm'

const navigation = [
  { name: 'Home', href: '/#home' },
  { name: 'About', href: '/#about' },
  { name: 'Industries', href: '/#industries' },
  { name: 'Contact', href: '/#contact' },
]

const industries = [
  { name: 'Pharmaceutical Machinery', href: '/industries/pharmaceutical' },
  { name: 'Plastic & Woven Machinery', href: '/industries/plastic-woven' },
  { name: 'SPM & Industrial Automation', href: '/industries/spm-automation' },
  { name: 'Textile Machinery', href: '/industries/textile' },
]

function Footer() {
  return (
    <footer className="bg-[#080d16] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-16 lg:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.25fr_0.55fr_0.75fr_1.15fr]">
          <div>
            <a href="/#home" className="inline-flex items-center">
              <img
                src="/usrway.png"
                alt="USRWAY"
                className="h-16 w-auto object-contain"
              />
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
              M/S USRWAY delivers specialized machinery, industrial automation,
              and engineered solutions for pharmaceutical, plastic, woven,
              textile, and manufacturing industries.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
              Navigation
            </h2>
            <ul className="mt-6 space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
              Industries
            </h2>
            <ul className="mt-6 space-y-3">
              {industries.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm leading-6 text-white/65 transition hover:text-white"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-blue-300">
              Locations & Direct Contact
            </h2>

            <div className="mt-6 space-y-5 text-sm leading-7 text-white/65">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-blue-400" />
                <address className="not-italic">
                  <span className="block font-semibold text-white/80">Registered Office · M/S USRWAY</span>
                  E/52, Mayur Park Building, B/h Park Vallabh,
                  Kaligam, Ahmedabad - 380019, Gujarat, India
                </address>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-blue-400" />
                <address className="not-italic">
                  <span className="block font-semibold text-white/80">Manufacturing Workshop (Vatva GIDC) · M/S USRWAY (Works)</span>
                  1, Shukham Estate, Nr. Vatva Railway Bridge,
                  Behind Ambica Estate, Vatva GIDC,
                  Ahmedabad - 382445, Gujarat, India
                </address>
              </div>

              <a
                href="tel:+919586686601"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-blue-400" />
                +91 95866 86601
              </a>

              <a
                href="mailto:usrteam03@gmail.com"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail size={18} className="shrink-0 text-blue-400" />
                usrteam03@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-5 pt-7 text-xs text-white/45 md:grid-cols-2 md:items-end">
          <p>
            © {new Date().getFullYear()} M/S USRWAY. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => openContactForm()}
            className="inline-flex items-center gap-2 font-semibold text-white md:justify-self-end"
          >
            Start a project
            <ArrowUpRight size={16} className="text-blue-400" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
