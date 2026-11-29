import { useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  Factory,
  FlaskConical,
  Menu,
  Shirt,
  Workflow,
  X,
} from 'lucide-react'
import { openContactForm } from './openContactForm'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Our Process', href: '#process' },
  { name: 'Contact', href: '#contact' },
]

const industries = [
  {
    name: 'Pharmaceutical Machinery',
    description: 'Filling equipment and pharmaceutical testing solutions.',
    href: '/industries/pharmaceutical',
    icon: FlaskConical,
  },
  {
    name: 'Plastic & Woven Machinery',
    description: 'Machinery for plastic processing and woven production.',
    href: '/industries/plastic-woven',
    icon: Factory,
  },
  {
    name: 'SPM & Industrial Automation',
    description: 'Custom machines and integrated industrial automation.',
    href: '/industries/spm-automation',
    icon: Workflow,
  },
  {
    name: 'Textile Machinery',
    description: 'Textile equipment parts and laboratory testing spares.',
    href: '/industries/textile',
    icon: Shirt,
  },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full">
      <nav className="glass-navbar flex w-full items-center justify-between px-2 py-2 md:px-10 md:py-3">
        <a href="#home" className="flex shrink-0 items-center lg:mr-[100px]">
          <img
            src="/usrway.png"
            alt="USRWAY Logo"
            className="h-[72px] w-auto max-w-[220px] object-contain md:h-20 md:max-w-[260px]"
          />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.slice(0, 2).map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="navbar-link text-sm font-semibold text-gray-900 transition hover:text-blue-700"
            >
              {item.name}
            </a>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
            onFocus={() => setIndustriesOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIndustriesOpen(false)
              }
            }}
          >
            <button
              type="button"
              onClick={() => setIndustriesOpen((open) => !open)}
              aria-expanded={industriesOpen}
              aria-haspopup="true"
              className="navbar-link flex items-center gap-1 py-3 text-sm font-semibold text-gray-900 transition hover:text-blue-700"
            >
              Industries
              <ChevronDown
                size={15}
                className={`text-blue-700 transition-transform ${
                  industriesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {industriesOpen && (
              <div className="navbar-dropdown absolute right-0 top-full w-[min(90vw,680px)] pt-3">
                <div className="rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
                  <div className="mb-3 border-b border-gray-100 px-3 pb-3">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                      Explore Our Industries
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Engineering for specialized manufacturing needs
                    </p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                  {industries.map((industry) => {
                    const Icon = industry.icon

                    return (
                      <a
                        key={industry.href}
                        href={industry.href}
                        className="group flex min-w-0 gap-4 rounded-xl p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-sm"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-700 group-hover:text-white">
                          <Icon size={21} />
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-gray-900">
                            {industry.name}
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-gray-500">
                            {industry.description}
                          </span>
                        </span>
                      </a>
                    )
                  })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navigation.slice(2).map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="navbar-link text-sm font-semibold text-gray-900 transition hover:text-blue-700"
            >
              {item.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => openContactForm()}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Contact Us
            <ArrowUpRight size={17} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="pr-2 text-gray-900 lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="glass-navbar mx-2 mt-2 p-5 lg:hidden">
          {navigation.slice(0, 2).map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-gray-900/10 py-3 text-sm font-semibold text-gray-900 transition hover:pl-2 hover:text-blue-700"
            >
              {item.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => setIndustriesOpen((open) => !open)}
            aria-expanded={industriesOpen}
            className="flex w-full items-center justify-between border-b border-gray-900/10 py-3 text-left text-sm font-semibold text-gray-900"
          >
            Industries
            <ChevronDown
              size={16}
              className={`text-blue-700 transition-transform ${
                industriesOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {industriesOpen && (
            <div className="space-y-1 border-b border-gray-900/10 py-2">
              {industries.map((industry) => {
                const Icon = industry.icon

                return (
                  <a
                    key={industry.href}
                    href={industry.href}
                    onClick={() => {
                      setMenuOpen(false)
                      setIndustriesOpen(false)
                    }}
                    className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-gray-700 transition hover:translate-x-1 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <Icon size={17} className="shrink-0 text-blue-700" />
                    {industry.name}
                  </a>
                )
              })}
            </div>
          )}

          {navigation.slice(2).map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-gray-900/10 py-3 text-sm font-semibold text-gray-900 transition hover:pl-2 hover:text-blue-700"
            >
              {item.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              openContactForm()
            }}
            className="mt-4 flex items-center justify-center gap-1 rounded-full bg-blue-700 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-md"
          >
            Contact Us
            <ArrowUpRight size={14} />
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar
