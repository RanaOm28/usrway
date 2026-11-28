import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Cpu, Gauge, Settings, Workflow } from 'lucide-react'
import { openContactForm } from '../../common/openContactForm'

const solutions = [
  { number: '01', title: 'Special Purpose Machines', description: 'Purpose-designed machinery built for a single operation or a complete application-specific production process.', icon: Settings },
  { number: '02', title: 'Customized Machinery', description: 'Custom-built equipment developed around component design, cycle time, process, and plant constraints.', icon: Cpu },
  { number: '03', title: 'Industrial Automation Systems', description: 'Integrated automation that improves accuracy, repeatability, safety, and production efficiency.', icon: Workflow },
  { number: '04', title: 'Custom Engineering Projects', description: 'End-to-end engineering support from requirement study and design through fabrication and commissioning.', icon: Gauge },
]

const features = [
  { icon: Cpu, title: 'Application-First Engineering', description: 'Requirements are converted into practical, efficient, and maintainable machine solutions.' },
  { icon: Workflow, title: 'Integrated Automation', description: 'Controls, sensors, pneumatic systems, and mechanical functions work as one coordinated system.' },
  { icon: Gauge, title: 'Performance Optimization', description: 'Equipment is developed to support throughput, repeatability, and reliable daily operation.' },
]

function SpmAutomation() {
  return (
    <main className="bg-white">
      <section className="relative min-h-[650px] overflow-hidden bg-gray-950">
        <img src="/spm-automation.jpg" alt="SPM and industrial automation" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-gray-950/25" />
        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-24 md:px-12 lg:px-16">
          <div className="max-w-3xl">
            <a href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"><ArrowLeft size={17} /> Back to Home</a>
            <div className="mb-6 flex items-center gap-3"><span className="h-[2px] w-10 bg-blue-500" /><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Industrial Solutions / 03</p></div>
            <h1 className="text-5xl font-semibold leading-[1.1] text-white md:text-7xl lg:text-8xl">SPM & Industrial<span className="mt-2 block font-serif italic text-blue-400">Automation</span></h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">Customized Special Purpose Machines and automation projects designed around specific manufacturing requirements.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#solutions" className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white hover:bg-blue-700">Explore Our Solutions <ArrowUpRight size={18} /></a>
              <button type="button" onClick={() => openContactForm('SPM & Industrial Automation')} className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white hover:bg-white hover:text-gray-900">Contact Us <ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">Custom Engineering</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight text-gray-900 md:text-5xl">Purpose-built systems for <span className="block font-serif italic text-blue-700">real production challenges.</span></h2>
            <p className="mt-7 text-base leading-8 text-gray-600">USRWAY develops custom machinery and automation systems for operations that require a solution beyond standard equipment.</p>
            <p className="mt-5 text-base leading-8 text-gray-600">We combine mechanical design, machine controls, pneumatics, sensors, and fabrication into an integrated system tailored to your application.</p>
          </div>
          <div className="overflow-hidden rounded-2xl"><img src="/spm-automation.jpg" alt="Industrial automation solutions" className="h-[480px] w-full object-cover" /></div>
        </div>
      </section>

      <section id="solutions" className="bg-gray-50 px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">What We Offer</p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight text-gray-900 md:text-6xl">Engineering & automation <span className="block font-serif italic text-blue-700">machinery solutions.</span></h2>
            <p className="mt-6 text-base leading-8 text-gray-600">Explore custom machinery, process equipment, and industrial automation projects built for specific operating requirements.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.number} className="group rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl md:p-10">
                  <div className="flex items-start justify-between"><span className="text-sm font-bold tracking-widest text-blue-600">{item.number}</span><div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white"><Icon size={26} /></div></div>
                  <h3 className="mt-10 text-2xl font-semibold text-gray-900">{item.title}</h3><p className="mt-4 text-sm leading-7 text-gray-600">{item.description}</p>
                  <button type="button" onClick={() => openContactForm(`SPM & Industrial Automation - ${item.title}`)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition group-hover:gap-4">Enquire Now <ArrowRight size={17} /></button>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">Our Capabilities</p><h2 className="mt-5 text-4xl font-semibold leading-tight text-gray-900 md:text-5xl">From concept to <span className="block font-serif italic text-blue-700">commissioning.</span></h2><p className="mt-6 text-base leading-8 text-gray-600">We support custom projects through process study, concept development, machine design, fabrication, assembly, testing, installation, and commissioning.</p></div>
          <div className="grid gap-8">{features.map((feature) => { const Icon = feature.icon; return <div key={feature.title} className="flex gap-5 border-b border-gray-200 pb-8"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={24} /></div><div><h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3><p className="mt-2 text-sm leading-7 text-gray-600">{feature.description}</p></div></div> })}</div>
        </div>
      </section>

      <section className="bg-gray-950 px-6 py-24 text-white md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl"><div className="grid gap-12 lg:grid-cols-2 lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Applications</p><h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">Improving manufacturing <span className="block font-serif italic text-blue-400">processes with automation.</span></h2></div><div className="grid gap-5 sm:grid-cols-2">{['Assembly & Testing', 'Material Handling', 'Inspection Systems', 'Cycle-Time Improvement'].map((application) => <div key={application} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-6"><CheckCircle2 size={20} className="mt-1 shrink-0 text-blue-400" /><p className="text-sm leading-7 text-white/85">{application}</p></div>)}</div></div></div>
      </section>

      <section id="contact" className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl"><div className="rounded-3xl bg-blue-700 px-8 py-16 text-center md:px-16 md:py-20"><Workflow size={32} className="mx-auto text-white" /><p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-blue-100">Let's Work Together</p><h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white md:text-6xl">Need a custom machine or automation system?</h2><p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">Share your process, production target, and constraints with USRWAY.</p><button type="button" onClick={() => openContactForm('SPM & Industrial Automation')} className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-700 hover:bg-gray-100">Contact USRWAY <ArrowUpRight size={18} /></button></div></div>
      </section>

      <section className="border-t border-gray-200 px-6 py-10 md:px-12 lg:px-16"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-700"><ArrowLeft size={17} /> Back to All Industries</a><p className="text-sm text-gray-400">USRWAY Machinery | SPM & Automation Solutions</p></div></section>
    </main>
  )
}

export default SpmAutomation
