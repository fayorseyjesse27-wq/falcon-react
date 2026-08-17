import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'

const items = [
  {
    title: 'We Find It, Whatever It Is',
    text: 'No fixed catalog, no limits. We search our supplier network until we find your material at the right specification and price.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-9 h-9">
        <circle cx="17" cy="17" r="11" />
        <path d="M25 25 L34 34" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Speed Is the Whole Point',
    text: 'Falcon is named for the fastest hunter alive. We act on your request immediately — most quotes returned within 24 hours.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-9 h-9">
        <path d="M20 6 L20 20 L28 24" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="20" r="15" />
      </svg>
    ),
  },
  {
    title: 'Private or Public, We Deliver',
    text: 'From individual entrepreneurs to institutions and government bodies, we scale to fit your rules, volume, and timeline.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-9 h-9">
        <path d="M8 34 V16 L20 8 L32 16 V34" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 34 V24 H24 V34" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Competitive Pricing',
    text: 'We negotiate directly with manufacturers and cut unnecessary middlemen, so you get strong rates without sacrificing quality.',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-9 h-9">
        <circle cx="20" cy="20" r="14" />
        <path d="M20 12 V28 M16 16 h6.5 a3.5 3.5 0 0 1 0 7 H16 M16 20 h5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function WhyFalcon() {
  return (
    <section id="why" className="px-[6%] py-8">
      <div className="max-w-[1180px] mx-auto mb-16">
        <Reveal>
          <div className="font-display italic text-xl text-accentBright/90 mb-3">What we offer</div>
          <h2 className="font-display font-semibold text-3xl lg:text-[2.6rem] text-chrome1">Why Institutions Trust Falcon</h2>
        </Reveal>
      </div>

      <div className="max-w-[1180px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <motion.div whileHover={{ y: -4 }} className="text-center sm:text-left">
              <div className="text-accent mb-5 inline-block">{it.icon}</div>
              <h3 className="font-display font-semibold text-lg text-chrome1 mb-2.5">{it.title}</h3>
              <p className="text-textdim text-[0.88rem] leading-relaxed">{it.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
