
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Droplets,
  SprayCan,
  ShieldCheck,
  Settings,
  Factory,
  CheckCircle2,
  Microscope,
  ClipboardCheck,
} from 'lucide-react'
import { openContactForm } from '../../common/openContactForm'

const solutions = [
  {
    number: '01',
    title: 'Eye Drop Filling Machines',
    description:
      'Machinery solutions for eye drop liquid filling applications, designed to support accurate and consistent filling processes.',
    icon: Droplets,
  },

  {
    number: '02',
    title: 'Nasal Spray Filling Machines',
    description:
      'Specialized filling machinery for nasal spray products and pharmaceutical liquid packaging applications.',
    icon: SprayCan,
  },

  {
    number: '03',
    title: 'Glove Leak Tester Machines',
    description:
      'Testing equipment designed to help identify leakage in gloves through dedicated testing procedures.',
    icon: ShieldCheck,
  },

  {
    number: '04',
    title: 'Pharmaceutical Liquid Filling Machinery',
    description:
      'Machinery solutions for pharmaceutical liquid filling requirements across different manufacturing applications.',
    icon: FlaskConical,
  },
]

const features = [
  {
    icon: Settings,
    title: 'Specialized Machinery',
    description:
      'Equipment solutions developed for specific pharmaceutical manufacturing requirements.',
  },
  {
    icon: ClipboardCheck,
    title: 'Testing Applications',
    description:
      'Dedicated testing equipment for inspection and quality-related applications.',
  },
  {
    icon: Factory,
    title: 'Industrial Applications',
    description:
      'Machinery solutions supporting pharmaceutical production environments.',
  },
]

function Pharmaceutical() {
  return (
    <main className="bg-white">

      {/* HERO SECTION */}

      <section className="relative min-h-[650px] overflow-hidden bg-gray-950">

        <img
          src="/pharmaceutical.jpg"
          alt="Pharmaceutical machinery"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-gray-950/30" />

        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-24 md:px-12 lg:px-16">

          <div className="max-w-3xl">

            <a
              href="/"
              className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Home
            </a>

            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-blue-500" />

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                Industrial Solutions / 01
              </p>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl">

              Pharmaceutical

              <span className="mt-2 block font-serif font-medium italic text-blue-400">
                Machinery
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">

              Specialized machinery solutions for pharmaceutical
              manufacturing, liquid filling applications and
              testing equipment.

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#solutions"
                className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Explore Our Solutions
                <ArrowUpRight size={18} />
              </a>

              <button
                type="button"
                onClick={() => openContactForm('Pharmaceutical Machinery')}
                className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-gray-900"
              >
                Contact Us
                <ArrowRight size={18} />
              </button>

            </div>

          </div>

        </div>

        <div className="absolute bottom-8 right-8 hidden text-right text-white/50 md:block">

          <p className="text-xs uppercase tracking-[0.3em]">
            USRWAY Machinery
          </p>

          <p className="mt-2 text-sm">
            Engineering Industrial Solutions
          </p>

        </div>

      </section>


      {/* INTRODUCTION SECTION */}

      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">

        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

          <div>

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-9 bg-blue-600" />

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
                Pharmaceutical Industry
              </p>

            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-gray-900 md:text-5xl">

              Precision solutions for

              <span className="block font-serif font-medium italic text-blue-700">
                pharmaceutical applications.
              </span>

            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">

              USRWAY Machinery provides specialized machinery
              solutions for pharmaceutical manufacturing and
              processing requirements.

            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">

              Our pharmaceutical machinery range includes
              liquid filling equipment, nasal spray filling
              applications, eye drop filling machines and
              glove leak testing equipment.

            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">

              We focus on providing suitable industrial
              machinery solutions according to different
              production and testing requirements.

            </p>

          </div>

          <div className="relative">

            <div className="overflow-hidden rounded-2xl">

              <img
                src="/pharmaceutical.jpg"
                alt="Pharmaceutical industrial solutions"
                className="h-[480px] w-full object-cover"
              />

            </div>

            <div className="absolute -bottom-8 -left-5 hidden rounded-xl bg-blue-700 p-7 text-white shadow-xl md:block">

              <FlaskConical size={32} />

              <p className="mt-4 text-xl font-semibold">
                Industrial
              </p>

              <p className="text-sm text-white/75">
                Pharmaceutical Solutions
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* SOLUTIONS SECTION */}

      <section
        id="solutions"
        className="bg-gray-50 px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 max-w-3xl">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[2px] w-9 bg-blue-600" />

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
                What We Offer
              </p>

            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-gray-900 md:text-6xl">

              Our pharmaceutical

              <span className="block font-serif font-medium italic text-blue-700">
                machinery solutions.
              </span>

            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">

              Explore our range of specialized machinery
              and testing equipment for pharmaceutical
              manufacturing applications.

            </p>

          </div>


          <div className="grid gap-6 md:grid-cols-2">

            {solutions.map((item) => {

              const Icon = item.icon

              return (

                <article
                  key={item.number}
                  className="group rounded-2xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl md:p-10"
                >

                  <div className="flex items-start justify-between">

                    <span className="text-sm font-bold tracking-widest text-blue-600">
                      {item.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">

                      <Icon size={26} />

                    </div>

                  </div>

                  <h3 className="mt-10 text-2xl font-semibold tracking-tight text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => openContactForm(`Pharmaceutical Machinery - ${item.title}`)}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition group-hover:gap-4"
                  >
                    Enquire Now
                    <ArrowRight size={17} />
                  </button>

                </article>

              )

            })}

          </div>

        </div>

      </section>


      {/* INDUSTRIAL CAPABILITIES */}

      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            <div>

              <div className="mb-5 flex items-center gap-3">

                <span className="h-[2px] w-9 bg-blue-600" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">
                  Our Capabilities
                </p>

              </div>

              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-gray-900 md:text-5xl">

                Machinery designed around

                <span className="block font-serif font-medium italic text-blue-700">
                  your requirements.
                </span>

              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">

                Different pharmaceutical applications require
                different machinery and testing solutions.
                Our product range covers specialized equipment
                for liquid filling and testing applications.

              </p>

            </div>

            <div className="grid gap-8">

              {features.map((feature) => {

                const Icon = feature.icon

                return (

                  <div
                    key={feature.title}
                    className="flex gap-5 border-b border-gray-200 pb-8"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">

                      <Icon size={24} />

                    </div>

                    <div>

                      <h3 className="text-lg font-semibold text-gray-900">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        {feature.description}
                      </p>

                    </div>

                  </div>

                )

              })}

            </div>

          </div>

        </div>

      </section>


      {/* APPLICATIONS SECTION */}

      <section className="bg-gray-950 px-6 py-24 text-white md:px-12 lg:px-16 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <div>

              <div className="mb-5 flex items-center gap-3">

                <span className="h-[2px] w-9 bg-blue-500" />

                <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
                  Applications
                </p>

              </div>

              <h2 className="text-4xl font-semibold leading-tight md:text-5xl">

                Supporting pharmaceutical

                <span className="block font-serif font-medium italic text-blue-400">
                  manufacturing processes.
                </span>

              </h2>

              <p className="mt-6 text-base leading-8 text-white/60">

                Our machinery range addresses different
                pharmaceutical liquid filling and testing
                requirements.

              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {[
                'Eye Drop Filling Applications',
                'Nasal Spray Filling Applications',
                'Glove Leakage Testing',
                'Pharmaceutical Liquid Filling',
              ].map((application) => (

                <div
                  key={application}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-6"
                >

                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-blue-400"
                  />

                  <p className="text-sm leading-7 text-white/85">
                    {application}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>


      {/* CONTACT SECTION */}

      <section
        id="contact"
        className="px-6 py-24 md:px-12 lg:px-16 lg:py-32"
      >

        <div className="mx-auto max-w-7xl">

          <div className="overflow-hidden rounded-3xl bg-blue-700 px-8 py-16 text-center md:px-16 md:py-20">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white">

              <Microscope size={32} />

            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-blue-100">
              Let's Work Together
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white md:text-6xl">

              Looking for pharmaceutical machinery solutions?

            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">

              Get in touch with USRWAY Machinery to discuss
              your machinery and equipment requirements.

            </p>

            <button
              type="button"
              onClick={() => openContactForm('Pharmaceutical Machinery')}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-700 transition hover:bg-gray-100"
            >
              Contact USRWAY
              <ArrowUpRight size={18} />
            </button>

          </div>

        </div>

      </section>


      {/* BACK TO INDUSTRIES */}

      <section className="border-t border-gray-200 px-6 py-10 md:px-12 lg:px-16">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">

          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to All Industries
          </a>

          <p className="text-sm text-gray-400">
            USRWAY Machinery | Pharmaceutical Solutions
          </p>

        </div>

      </section>

    </main>
  )
}

export default Pharmaceutical
