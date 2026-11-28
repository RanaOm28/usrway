import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ClipboardCheck, Settings, Shirt, Wrench } from 'lucide-react'
import { openContactForm } from '../../common/openContactForm'

const solutions = [
  { number: '01', title: 'Technorama Machine Spares', description: 'Replacement parts and components for Technorama textile machinery and testing applications.', icon: Wrench },
  { number: '02', title: 'Hanging Test Machine Parts', description: 'Spares and components for hanging test machines used in textile laboratory environments.', icon: Settings },
  { number: '03', title: 'Lab UTM Machine Parts', description: 'Parts and components for laboratory universal testing machines and textile testing equipment.', icon: ClipboardCheck },
  { number: '04', title: 'Yanjay Lab Testing Machine Parts', description: 'Application-specific parts for Yanjay laboratory testing equipment and industrial textile use.', icon: Shirt },
]

const features = [
  { icon: Wrench, title: 'Specialized Spares', description: 'Machine parts selected and supplied for specific textile and laboratory applications.' },
  { icon: ClipboardCheck, title: 'Application Knowledge', description: 'Support for identifying the right component using machine model, function, and requirement.' },
  { icon: Settings, title: 'Replacement Support', description: 'Spares intended to help maintain equipment availability and consistent testing operation.' },
]

function TextileMachinery() {
  return (
    <main className="bg-white">
      <section className="relative min-h-[650px] overflow-hidden bg-gray-950">
        <img src="/textile-machinery.jpg" alt="Textile machinery" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-gray-950/25" />
        <div className="relative mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-24 md:px-12 lg:px-16">
          <div className="max-w-3xl">
            <a href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white"><ArrowLeft size={17} /> Back to Home</a>
            <div className="mb-6 flex items-center gap-3"><span className="h-[2px] w-10 bg-blue-500" /><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Industrial Solutions / 04</p></div>
            <h1 className="text-5xl font-semibold leading-[1.1] text-white md:text-7xl lg:text-8xl">Textile<span className="mt-2 block font-serif italic text-blue-400">Machinery</span></h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">Specialized textile machinery spare parts and components for laboratory testing equipment and industrial textile applications.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#solutions" className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-semibold text-white hover:bg-blue-700">Explore Our Solutions <ArrowUpRight size={18} /></a>
              <button type="button" onClick={() => openContactForm('Textile Machinery')} className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white hover:bg-white hover:text-gray-900">Contact Us <ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">Textile Industry</p><h2 className="mt-5 text-4xl font-semibold leading-tight text-gray-900 md:text-5xl">Reliable parts for <span className="block font-serif italic text-blue-700">testing & textile operations.</span></h2><p className="mt-7 text-base leading-8 text-gray-600">USRWAY supplies specialized spares and components for textile laboratories and machinery used in quality testing.</p><p className="mt-5 text-base leading-8 text-gray-600">Our range includes parts for Technorama, hanging test machines, laboratory UTM machines, and Yanjay laboratory testing equipment.</p></div>
          <div className="overflow-hidden rounded-2xl"><img src="/textile-machinery.jpg" alt="Textile industrial solutions" className="h-[480px] w-full object-cover" /></div>
        </div>
      </section>

      <section id="solutions" className="bg-gray-50 px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">What We Offer</p><h2 className="mt-5 text-4xl font-semibold leading-tight text-gray-900 md:text-6xl">Textile machinery parts <span className="block font-serif italic text-blue-700">& components.</span></h2><p className="mt-6 text-base leading-8 text-gray-600">Explore spare parts and replacement components for textile laboratory and testing machinery.</p></div>
          <div className="grid gap-6 md:grid-cols-2">
            {solutions.map((item) => { const Icon = item.icon; return <article key={item.number} className="group rounded-2xl border border-gray-200 bg-white p-8 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl md:p-10"><div className="flex items-start justify-between"><span className="text-sm font-bold tracking-widest text-blue-600">{item.number}</span><div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white"><Icon size={26} /></div></div><h3 className="mt-10 text-2xl font-semibold text-gray-900">{item.title}</h3><p className="mt-4 text-sm leading-7 text-gray-600">{item.description}</p><button type="button" onClick={() => openContactForm(`Textile Machinery - ${item.title}`)} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition group-hover:gap-4">Enquire Now <ArrowRight size={17} /></button></article> })}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-700">Our Capabilities</p><h2 className="mt-5 text-4xl font-semibold leading-tight text-gray-900 md:text-5xl">Spares selected for <span className="block font-serif italic text-blue-700">machine compatibility.</span></h2><p className="mt-6 text-base leading-8 text-gray-600">Send the machine name, model, part drawing, or description so we can help identify the correct requirement.</p></div>
          <div className="grid gap-8">{features.map((feature) => { const Icon = feature.icon; return <div key={feature.title} className="flex gap-5 border-b border-gray-200 pb-8"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={24} /></div><div><h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3><p className="mt-2 text-sm leading-7 text-gray-600">{feature.description}</p></div></div> })}</div>
        </div>
      </section>

      <section className="bg-gray-950 px-6 py-24 text-white md:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-7xl"><div className="grid gap-12 lg:grid-cols-2 lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">Applications</p><h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">Supporting textile <span className="block font-serif italic text-blue-400">testing operations.</span></h2></div><div className="grid gap-5 sm:grid-cols-2">{['Laboratory Testing', 'Strength Testing', 'Hanging Test Equipment', 'Machine Maintenance'].map((application) => <div key={application} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-6"><CheckCircle2 size={20} className="mt-1 shrink-0 text-blue-400" /><p className="text-sm leading-7 text-white/85">{application}</p></div>)}</div></div></div>
      </section>

      <section id="contact" className="px-6 py-24 md:px-12 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-7xl"><div className="rounded-3xl bg-blue-700 px-8 py-16 text-center md:px-16 md:py-20"><Shirt size={32} className="mx-auto text-white" /><p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-blue-100">Let's Work Together</p><h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white md:text-6xl">Looking for textile machinery parts?</h2><p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">Share the machine model or component requirement with USRWAY.</p><button type="button" onClick={() => openContactForm('Textile Machinery')} className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-blue-700 hover:bg-gray-100">Contact USRWAY <ArrowUpRight size={18} /></button></div></div>
      </section>

      <section className="border-t border-gray-200 px-6 py-10 md:px-12 lg:px-16"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5"><a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-700"><ArrowLeft size={17} /> Back to All Industries</a><p className="text-sm text-gray-400">USRWAY Machinery | Textile Machinery Solutions</p></div></section>
    </main>
  )
}

export default TextileMachinery
