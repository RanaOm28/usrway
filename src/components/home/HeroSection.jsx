
import { useState, useEffect } from 'react'
import { openContactForm } from '../common/openContactForm'

import {
  ArrowUpRight,
  Factory,
  FlaskConical,
  Workflow,
} from 'lucide-react'

function HeroSection() {

  // Hero images are served from Vite's public asset root.
  const slides = [
    'homepage-3.png',
    'pharmaceutical.jpg',
    'spm-automation.jpg',
    'textile-machinery.jpg',
  ].map((image) => `${import.meta.env.BASE_URL}${image}`)

  // Current image index
  const [currentSlide, setCurrentSlide] = useState(0)

  // Automatically change image every 2 seconds
  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentSlide((previousSlide) =>
        (previousSlide + 1) % slides.length
      )

    }, 2000)

    // Clear interval when component unmounts
    return () => clearInterval(interval)

  }, [])

  return (

    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-gray-900"
    >

      {/* BACKGROUND IMAGE SLIDER */}

      {slides.map((image, index) => (

        <img
          key={image}
          src={image}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            currentSlide === index
              ? 'opacity-100'
              : 'opacity-0'
          }`}
        />

      ))}

      {/* DARK OVERLAY */}

      <div className="hero-overlay absolute inset-0" />

      {/* HERO CONTENT */}

      <div className="relative z-10 flex min-h-screen w-full items-center px-7 pb-16 pt-60 md:px-10 lg:px-16">

        <div className="max-w-[760px]">

          {/* SMALL TITLE */}

          <div className="mb-7 flex items-center gap-3">

            <span className="h-px w-10 bg-blue-300" />

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300 md:text-sm">

              Engineering & Industrial Solutions

            </p>

          </div>

          {/* MAIN HEADING */}

          <h1 className="hero-title text-5xl font-medium leading-[1.13] text-white md:text-6xl lg:text-[82px]">

            Engineering
            <br />

            Innovation ,

            <br />

            Manufacturing
            <br />

            <span>Excellence.</span>

          </h1>

          {/* DESCRIPTION */}

          <p className="mt-7 max-w-[610px] text-sm leading-7 text-white/80 md:text-lg md:leading-8">

            Delivering advanced pharmaceutical machinery,
            plastic & woven machinery, and customized industrial
            automation solutions designed for modern industries.

          </p>

          {/* BUTTONS */}

          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#industries"
              className="flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-gray-900 transition hover:bg-blue-300"
            >

              Explore Our Solutions

              <ArrowUpRight size={19} className="text-blue-600" />

            </a>

            <button
              type="button"
              onClick={() => openContactForm()}
              className="flex items-center gap-2 rounded-full border border-white/60 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-gray-900"
            >

              Contact Us

            </button>

          </div>

          {/* INDUSTRY HIGHLIGHTS */}

          <div className="mt-16 flex flex-wrap gap-7 border-t border-white/25 pt-6">

            <div className="flex items-center gap-3">

              <FlaskConical
                size={23}
                className="text-blue-300"
              />

              <span className="text-xs font-medium text-white/90 md:text-sm">
                Pharmaceutical
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Factory
                size={23}
                className="text-blue-300"
              />

              <span className="text-xs font-medium text-white/90 md:text-sm">
                Plastic & Woven
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Workflow
                size={23}
                className="text-blue-300"
              />

              <span className="text-xs font-medium text-white/90 md:text-sm">
                Industrial Automation
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* SLIDER INDICATORS */}

      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-3">

        {slides.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? 'w-10 bg-blue-300'
                : 'w-5 bg-white/60'
            }`}
          />

        ))}

      </div>

    </section>

  )
}

export default HeroSection
