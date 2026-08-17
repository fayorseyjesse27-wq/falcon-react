import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'

export default function FinalCta() {
  return (
    <section id="contact" className="border-t border-white/[0.09] bg-gradient-to-b from-[#101317] to-void text-center px-[6%] py-28">
      <Reveal>
        <div className="font-display italic text-xl text-accentBright/90 mb-4">Reservation</div>
        <h2 className="font-display font-semibold text-3xl sm:text-5xl text-chrome1 mb-5 leading-tight">
          Whatever You Need,<br /><em className="italic font-medium text-accentBright">We&rsquo;ll Hunt It Down.</em>
        </h2>
        <p className="max-w-lg mx-auto text-chrome2/80 font-light leading-relaxed mb-9">
          Fill out the request console above and receive a quote within 24 hours — at rates built to keep your work moving.
        </p>
        <motion.a
          href="#request"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block font-mono text-[0.72rem] font-bold uppercase tracking-wider px-8 py-4 rounded-sm text-[#231A0A] bg-gradient-to-b from-accentBright to-accent shadow-[0_10px_26px_rgba(201,169,104,0.25)]"
        >
          Submit a Material Request
        </motion.a>
      </Reveal>
    </section>
  )
}
