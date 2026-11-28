import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  PackageCheck,
  Ruler,
} from 'lucide-react'

const processSteps = [
  {
    number: '01',
    title: 'Requirement',
    description: 'We understand your product, process, capacity, and production goals.',
    icon: ClipboardCheck,
  },
  {
    number: '02',
    title: 'Design',
    description: 'Our team develops a practical concept tailored to your application.',
    icon: Ruler,
  },
  {
    number: '03',
    title: 'Manufacturing',
    description: 'Components are built and assembled with care by our engineering team.',
    icon: Factory,
  },
  {
    number: '04',
    title: 'Quality Check',
    description: 'The machine is inspected and tested against agreed requirements.',
    icon: CheckCircle2,
  },
  {
    number: '05',
    title: 'Delivery',
    description: 'Your solution is prepared for delivery, installation, and commissioning.',
    icon: PackageCheck,
  },
]

function ManufacturingProcess() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-6 py-24 text-gray-900 md:px-12 lg:px-16 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-blue-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-cyan-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-blue-600" />
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700 md:text-sm">
              How We Work
            </p>
            <span className="h-px w-9 bg-blue-600" />
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Our Manufacturing
            <span className="block font-serif font-medium italic text-blue-700">
              Process
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-600 md:text-base">
            A clear, collaborative journey from your first requirement to a
            tested solution ready for production.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-gray-200 lg:block">
            <div
              className={`h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-[width] duration-[1800ms] ease-out ${
                isVisible ? 'w-full' : 'w-0'
              }`}
            />
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <li
                  key={step.number}
                  className={`transition-all duration-700 ${
                    isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-6 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 140}ms` }}
                >
                  <article className="group relative h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl lg:px-5 lg:pb-7 lg:pt-0 lg:text-center">
                    <div className="relative z-10 mb-6 flex items-center gap-4 lg:mb-7 lg:justify-center">
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-700 transition duration-300 group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_8px_24px_rgba(37,99,235,0.25)]">
                        <Icon size={28} strokeWidth={1.7} />
                      </div>
                      <span className="font-mono text-sm font-bold tracking-widest text-blue-700 lg:hidden">
                        {step.number}
                      </span>
                    </div>

                    <span className="hidden font-mono text-xs font-bold tracking-[0.2em] text-blue-700 lg:block">
                      STEP {step.number}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 md:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {step.description}
                    </p>

                    {index < processSteps.length - 1 && (
                      <ArrowRight
                        size={17}
                        className="absolute -right-3 top-8 z-20 hidden rounded-full bg-white text-blue-600 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </article>
                </li>
              )
            })}
          </ol>
        </div>

        <p className="mt-10 text-center text-xs font-medium uppercase tracking-[0.18em] text-gray-500">
          Requirement <span className="px-2 text-blue-600">→</span> Design
          <span className="px-2 text-blue-600">→</span> Manufacturing
          <span className="px-2 text-blue-600">→</span> Quality Check
          <span className="px-2 text-blue-600">→</span> Delivery
        </p>
      </div>
    </section>
  )
}

export default ManufacturingProcess
