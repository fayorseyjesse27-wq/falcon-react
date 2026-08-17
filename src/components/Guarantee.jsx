import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'

export default function Guarantee() {
  return (
    <section className="border-y border-white/[0.09] bg-gradient-to-b from-[#0D0F11] to-void">
      <div className="max-w-[1120px] mx-auto px-[6%] py-24 grid md:grid-cols-[1fr_auto] gap-14 items-center">
        <Reveal>
          <div className="font-display italic text-xl text-accentBright/90 mb-3">The Falcon guarantee</div>
          <h2 className="font-display font-semibold text-3xl lg:text-4xl text-chrome1 mb-4 leading-tight">
            Every Request, <em className="italic font-medium text-accentBright">Fast-Tracked.</em>
          </h2>
          <p className="text-chrome2/80 font-light leading-relaxed max-w-md mb-7">
            The moment your request reaches us, it is already moving — verified against your specification, priced competitively, and tracked from source to delivery.
          </p>
          <motion.a
            href="#request"
            whileHover={{ x: 4 }}
            className="inline-flex items-center gap-2 font-body text-sm text-chrome1 border-b border-accent/60 pb-1 tracking-wide"
          >
            Start a request →
          </motion.a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative w-40 h-40 rounded-full flex items-center justify-center border border-white/[0.18]"
               style={{ background: 'radial-gradient(circle at 35% 30%, #2A2D33, #101216 70%)' }}>
            <motion.span
              className="absolute -inset-px rounded-full border-2 border-dashed border-accent/45"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <div className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-accentBright text-center leading-[1.8]">
              Fast<br />Tracked<br />★ Falcon ★<br />Corp.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
