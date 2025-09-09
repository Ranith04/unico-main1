import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
  title: 'Careers | UNICO',
  description: 'Join our team to transform how businesses operate through automation and engineering excellence.'
}

const benefits = [
  {
    title: 'Flexible Work',
    description:
      "We believe in results over rigid schedules. Work when you're most productive with flexible scheduling that respects your work-life balance.",
  },
  {
    title: 'Learning Culture',
    description:
      'Continuous learning is at our core. Get regular training, education allowances, and mentorship from industry experts.',
  },
  {
    title: 'Remote First',
    description:
      'Our globally distributed team collaborates seamlessly across time zones. Work from anywhere with a digital-first approach.',
  },
  {
    title: 'Recognition',
    description:
      "Your contributions matter. We celebrate achievements, offer competitive compensation, and provide clear paths for growth.",
  },
]

const values = [
  { key: 'I', title: 'Innovate', subtitle: 'Constantly', description: 'We dare to dream big, push boundaries, and create meaningful impact.' },
  { key: 'N', title: 'Never', subtitle: 'Settle', description: "We pursue excellence and refuse mediocrity in everything we do." },
  { key: 'S', title: 'Service', subtitle: 'Empathy', description: 'We listen, anticipate, and go above and beyond to serve our customers.' },
  { key: 'P', title: 'Promote', subtitle: 'Ownership', description: 'We take responsibility and hold ourselves accountable for outcomes.' },
  { key: 'I', title: 'Integrity', subtitle: 'Driven', description: 'We act with transparency, honesty, and fairness.' },
  { key: 'R', title: 'Resilient', subtitle: 'Mindset', description: 'We see setbacks as opportunities to learn and grow.' },
  { key: 'E', title: 'Embrace', subtitle: 'Agility', description: 'We adapt quickly and find creative solutions to complex challenges.' },
]

const positions = [
  {
    team: 'Software Development',
    location: 'Bengaluru / On-Site',
    type: 'Full-Time',
    title: 'Software Developer',
    exp: '1+ year experience',
  },
  {
    team: 'Business Development',
    location: 'Bengaluru / On-Site',
    type: 'Full-Time',
    title: 'Business Development Executive',
    exp: '1+ year experience',
  },
  {
    team: 'Social Media',
    location: 'Bengaluru / On-Site',
    type: 'Full-Time',
    title: 'Social Media Manager',
    exp: '6+ months experience',
  },
  {
    team: 'Content Creator',
    location: 'Bengaluru / On-Site',
    type: 'Full-Time',
    title: 'Content Creator',
    exp: '6+ months experience',
  },
]

export default function CareerPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 bg-gradient-to-b from-purple-900/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-purple-400 font-semibold tracking-wide uppercase text-xs sm:text-sm">Careers</p>
            <h1 className="mt-3 text-3xl sm:text-5xl font-bold leading-tight">Join Our Team</h1>
            <p className="mt-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              We are looking for passionate individuals to help us transform how businesses operate through automation and engineering excellence.
            </p>
            <div className="mt-6">
              <a href="#open-positions" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 px-4 py-2.5 text-white text-sm font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-lg">
                View open positions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 sm:py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">Growth Culture & Benefits</h2>
            <p className="mt-3 text-gray-300 text-sm sm:text-base">We're building a culture that values growth, innovation, and well-being.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-6 backdrop-blur">
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-gray-300 text-sm">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Life at UNICO (gallery) */}
      <section className="py-12 sm:py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">Life at UNICO</h2>
            <p className="mt-3 text-gray-300 text-sm sm:text-base">A glimpse into our collaborative culture, activities, and moments that define us.</p>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { src: '/assets/onam.jpg', alt: 'Team Onam celebration group' },
              { src: '/assets/onam1.jpg', alt: 'Onam celebration at office entrance' },
              { src: '/assets/sports.jpg', alt: 'Team sports and medals' },
              { src: '/assets/trip.jpg', alt: 'Team trip group photo' },
              { src: '/assets/trip1.jpg', alt: 'Team trip swimming pool fun' },
            ].map((img) => (
              <div key={img.src} className="relative w-full h-48 sm:h-56 lg:h-64 rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">INSPIRE: Values We Live By</h2>
            <p className="mt-3 text-gray-300 text-sm sm:text-base">Committed to values that ensure trust, reliability, and continuous improvement.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold">{v.key}</div>
                  <div>
                    <p className="text-sm text-purple-300">{v.title}</p>
                    <h3 className="text-lg font-semibold -mt-0.5">{v.subtitle}</h3>
                  </div>
                </div>
                <p className="mt-3 text-gray-300 text-sm">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section id="open-positions" className="py-12 sm:py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">Open Positions</h2>
            <p className="mt-3 text-gray-300 text-sm sm:text-base">Join our team and help us build the future of automation and engineering.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-6">
            {positions.map((p) => (
              <div key={p.title} className="rounded-xl border border-white/10 bg-white/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-purple-300 text-xs font-medium uppercase tracking-wide">{p.team}</p>
                  <h3 className="mt-1 text-lg sm:text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-gray-300 text-sm">{p.location} • {p.type} • {p.exp}</p>
                </div>
                <div>
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 px-4 py-2.5 text-white text-sm font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200">Apply Now</Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-6 text-center">
            <p className="text-sm sm:text-base text-gray-300">Don't see a position that fits your skills? We're always on the lookout for exceptional talent.</p>
            <div className="mt-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-purple-700 px-4 py-2.5 text-white text-sm font-medium hover:from-purple-700 hover:to-purple-800 transition-all duration-200">Contact Our Recruiting Team</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


