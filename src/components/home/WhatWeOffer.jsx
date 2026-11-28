
import {
  ArrowUpRight,
  FlaskConical,
  Factory,
  Workflow,
  Shirt,
} from 'lucide-react'

const industries = [
  {
    number: '01',
    title: 'Pharmaceutical',
    subtitle: 'Machinery',
    icon: FlaskConical,

    description:
      'Specialized machinery solutions for pharmaceutical manufacturing, liquid filling applications and testing equipment.',

    image: '/pharmaceutical.jpg',

    path: '/industries/pharmaceutical',

    solutions: [
      'Eye Drop Filling Machines',
      'Nasal Spray Filling Machines',
      'Glove Leak Tester Machines',
      'Pharmaceutical Liquid Filling Machinery',
    ],
  },

  {
    number: '02',
    title: 'Plastic & Woven',
    subtitle: 'Machinery',
    icon: Factory,

    description:
      'Reliable machinery solutions for plastic processing and woven industry manufacturing applications.',

    image: '/plastic-woven.jpg',

    path: '/industries/plastic-woven',

    solutions: [
      'BCS Machinery',
      'Back-Closure Machinery',
      'Plastic Industry Machinery',
      'Woven Manufacturing Machinery',
    ],
  },

  {
    number: '03',
    title: 'SPM & Industrial',
    subtitle: 'Automation',
    icon: Workflow,

    description:
      'Customized Special Purpose Machines and automation projects designed around specific manufacturing requirements.',

    image: '/spm-automation.jpg',

    path: '/industries/spm-automation',

    solutions: [
      'Special Purpose Machines',
      'Customized Machinery',
      'Industrial Automation Systems',
      'Custom Engineering Projects',
    ],
  },

  {
    number: '04',
    title: 'Textile',
    subtitle: 'Machinery',
    icon: Shirt,

    description:
      'Specialized textile machinery spare parts and components for laboratory testing equipment and industrial textile applications.',

    image: '/textile-machinery.jpg',

    path: '/industries/textile',

    solutions: [
      'Technorama Machine Spares',
      'Hanging Test Machine Parts',
      'Lab UTM Machine Parts',
      'Yanjay Lab Testing Machine Parts',
    ],
  },
]

function WhatWeOffer() {

  return (

    <section
      id="industries"
      className="bg-white px-6 py-24 md:px-12 lg:px-16 lg:py-28"
    >

      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADING */}

        <div className="mb-14 max-w-3xl">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-[2px] w-9 bg-blue-600" />

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700 md:text-sm">

              What We Offer

            </p>

          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-gray-900 md:text-5xl lg:text-6xl">

            Engineering solutions

            <br />

            for <span className="font-serif font-medium italic text-blue-700">
              every industry.
            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-gray-600 md:text-base">

            From pharmaceutical manufacturing to plastic processing
            and customized industrial automation, we provide
            specialized machinery solutions designed to meet
            diverse industrial requirements.

          </p>

        </div>

        {/* INDUSTRY CARDS */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

          {industries.map((industry) => {

            const Icon = industry.icon

            return (

              <article
                key={industry.number}
                className="group relative h-[480px] overflow-hidden rounded-2xl bg-gray-900 md:h-[540px]"
              >

                {/* BACKGROUND IMAGE */}

                <img
                  src={industry.image}
                  alt={`${industry.title} ${industry.subtitle}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* DARK GRADIENT */}

                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/45 to-gray-950/10 transition duration-500 group-hover:from-gray-950 group-hover:via-gray-950/65" />

                {/* CARD CONTENT */}

                <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">

                  {/* TOP AREA */}

                  <div className="flex items-center justify-between">

                    <span className="text-sm font-semibold tracking-[0.2em] text-white/80">

                      {industry.number}

                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition duration-300 group-hover:border-blue-400 group-hover:bg-blue-600">

                      <Icon size={22} />

                    </div>

                  </div>

                  {/* BOTTOM AREA */}

                  <div>

                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">

                      Industrial Solutions

                    </p>

                    <h3 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">

                      {industry.title}

                      <br />

                      <span className="font-serif font-medium italic">

                        {industry.subtitle}

                      </span>

                    </h3>

                    <p className="mt-4 max-w-sm text-sm leading-7 text-white/75">

                      {industry.description}

                    </p>

                    {/* SOLUTIONS LIST */}

                    <div className="mt-5 max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-48 group-hover:opacity-100">

                      <div className="border-t border-white/25 pt-4">

                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-300">

                          Our Solutions

                        </p>

                        <ul className="grid grid-cols-1 gap-2">

                          {industry.solutions.map((solution) => (

                            <li
                              key={solution}
                              className="flex items-center gap-2 text-xs text-white/90"
                            >

                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />

                              {solution}

                            </li>

                          ))}

                        </ul>

                      </div>

                    </div>

                    {/* EXPLORE BUTTON */}

                    <a
                      href={industry.path}
                      className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/50 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:border-blue-500 hover:bg-blue-600"
                    >

                      Explore Solutions

                      <ArrowUpRight size={17} />

                    </a>

                  </div>

                </div>

              </article>

            )

          })}

        </div>

      </div>

    </section>

  )

}

export default WhatWeOffer
