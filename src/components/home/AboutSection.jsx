
import { useEffect, useRef, useState } from 'react'

import {
  ArrowUpRight,
  Factory,
  Settings,
  ShieldCheck,
  Headset,
} from 'lucide-react'

function AboutSection() {

  // Reference for detecting section visibility
  const sectionRef = useRef(null)

  // Animation progress
  const [progress, setProgress] = useState(0)

  // Statistics data
  const statistics = [
    {
      value: 5,
      suffix: '+',
      label: 'Years of Experience',
      icon: Factory,
    },
    {
      value: 250,
      suffix: '+',
      label: 'Machines Delivered',
      icon: Settings,
    },
    {
      value: 100,
      suffix: '+',
      label: 'Satisfied Clients',
      icon: ShieldCheck,
    },
  ]

  // Animated counter effect
  useEffect(() => {

    let animationFrame
    let hasStarted = false

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting && !hasStarted) {

          hasStarted = true

          const startTime = performance.now()
          const duration = 2400

          const animate = (currentTime) => {

            const elapsed = currentTime - startTime

            const percentage = Math.min(
              elapsed / duration,
              1
            )

            // Smooth ease-out animation
            const easedProgress =
              1 - Math.pow(1 - percentage, 4)

            setProgress(easedProgress)

            if (percentage < 1) {

              animationFrame =
                requestAnimationFrame(animate)

            }

          }

          animationFrame =
            requestAnimationFrame(animate)

          observer.disconnect()

        }

      },
      {
        threshold: 0.3,
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      observer.disconnect()
      cancelAnimationFrame(animationFrame)
    }

  }, [])

  return (

    <section
      id="about"
      ref={sectionRef}
      className="bg-[#fafbfc] px-6 py-20 md:px-12 lg:px-16 lg:py-28"
    >

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* LEFT SIDE - IMAGE */}

        <div className="relative">

          {/* Main Image */}

          <div className="relative overflow-hidden rounded-2xl">

            <img
              src="/USRWAYBIGIMAGE.png"
              alt="USRWAY Industrial Machinery and Engineering"
              className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 md:h-[550px]"
            />

          </div>

          {/* Image Bottom Label */}

          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl border border-white/30 bg-white/90 px-5 py-4 shadow-lg backdrop-blur-md">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50">

              <Factory
                size={23}
                className="text-blue-700"
              />

            </div>

            <div>

              <p className="text-sm font-bold text-gray-900">
                USRWAY
              </p>

              <p className="text-xs text-gray-500">
                Industrial Engineering
              </p>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE - CONTENT */}

        <div>

          {/* Small Label */}

          <div className="mb-5 flex items-center gap-3">

            <span className="h-[2px] w-9 bg-blue-600" />

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700 md:text-sm">

              About USRWAY

            </p>

          </div>

          {/* Main Heading */}

          <h2 className="text-4xl font-semibold leading-[1.2] tracking-tight text-gray-900 md:text-5xl lg:text-[54px]">

            Engineering
            <br />

            <span className="font-serif font-medium italic text-blue-700">

              Excellence.

            </span>

            <br />

            Built for Industry.

          </h2>

          {/* Description */}

          <p className="mt-7 text-sm leading-8 text-gray-600 md:text-base">

            USRWAY is focused on delivering innovative industrial
            machinery and customized engineering solutions
            for diverse manufacturing industries.

          </p>

          <p className="mt-4 text-sm leading-8 text-gray-600 md:text-base">

            Our expertise spans pharmaceutical machinery,
            plastic and woven machinery, and Special Purpose
            Machine (SPM) automation projects. We focus on
            dependable performance, precision engineering,
            efficient operations, and solutions tailored to
            specific customer requirements.

          </p>

          {/* FEATURES */}

          <div className="mt-7 grid gap-4 sm:grid-cols-2">

            <div className="flex items-center gap-3">

              <ShieldCheck
                size={21}
                className="shrink-0 text-blue-700"
              />

              <span className="text-sm font-semibold text-gray-800">
                Quality-Focused Engineering
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Settings
                size={21}
                className="shrink-0 text-blue-700"
              />

              <span className="text-sm font-semibold text-gray-800">
                Customized Machinery
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Factory
                size={21}
                className="shrink-0 text-blue-700"
              />

              <span className="text-sm font-semibold text-gray-800">
                Industrial Solutions
              </span>

            </div>

            <div className="flex items-center gap-3">

              <Headset
                size={21}
                className="shrink-0 text-blue-700"
              />

              <span className="text-sm font-semibold text-gray-800">
                Customer Support
              </span>

            </div>

          </div>

          {/* STATISTICS */}

          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-gray-200 pt-8">

            {statistics.map((stat, index) => {

              const Icon = stat.icon

              const animatedValue = Math.floor(
                stat.value * progress
              )

              return (

                <div key={stat.label}>

                  <div className="mb-3 flex items-center gap-2">

                    <Icon
                      size={17}
                      className="text-blue-700"
                    />

                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 md:text-xs">
                      {index === 0
                        ? 'Experience'
                        : index === 1
                          ? 'Delivery'
                          : 'Customers'}
                    </span>

                  </div>

                  <h3 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">

                    {animatedValue}
                    {stat.suffix}

                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-gray-500 md:text-sm">

                    {stat.label}

                  </p>

                </div>

              )

            })}

          </div>

          {/* BUTTON */}

          <a
            href="#industries"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-gray-900 px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-blue-700"
          >

            Discover Our Expertise

            <ArrowUpRight size={18} />

          </a>

        </div>

      </div>

    </section>

  )
}

export default AboutSection
