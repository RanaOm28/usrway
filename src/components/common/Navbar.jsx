
import { useState } from 'react'
import { openContactForm } from './openContactForm'

import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react'

function Navbar() {

  // Mobile menu state
  const [menuOpen, setMenuOpen] = useState(false)

  // Navigation links
  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Industries', href: '#industries' },
    { name: 'Contact', href: '#contact' },
  ]

  return (

    <header className="absolute top-10 left-0 z-50 w-full px-5 pt-10 md:px-10 md:pt-10">

      <nav className="glass-navbar mx-auto flex max-w-[1480px] items-center justify-between rounded-full px-3 py-0 md:px-7 md:py-3.5">

        {/* COMPANY LOGO */}

        <a href="#home" className="flex items-center">

          <img
            src="/usrway.png"
            alt="USRWAY Logo"
            className="h-15 w-auto max-w-[250px] object-fill px-10"
          />

        </a>

        {/* DESKTOP NAVBAR */}

        <div className="hidden items-center gap-9 lg:flex">

          {navigation.map((item) => (

            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-1 text-sm font-medium text-white transition hover:text-blue-300"
            >

              {item.name}

              {item.name === 'Industries' && (
                <ChevronDown size={14} className="text-blue-300" />
              )}

            </a>

          ))}

        </div>

        {/* CONTACT BUTTON */}

        <button
          type="button"
          onClick={() => openContactForm()}
          className="hidden items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-blue-300 lg:flex"
        >

          Contact Us

          <ArrowUpRight size={17} className="text-blue-600" />

        </button>

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white lg:hidden"
          aria-label="Toggle menu"
        >

          {menuOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}

        </button>

      </nav>

      {/* MOBILE MENU */}

      {menuOpen && (

        <div className="glass-navbar mx-2 mt-3 rounded-2xl p-5 lg:hidden">

          {navigation.map((item) => (

            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-white/20 py-3 text-sm font-medium text-white"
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
            className="mt-4 flex items-center justify-center gap-1 rounded-full bg-white px-5 py-2 text-sm font-semibold text-gray-900"
          >

            Contact Us

            <ArrowUpRight size={12} className="text-blue-600" />

          </button>

        </div>

      )}

    </header>

  )
}

export default Navbar
