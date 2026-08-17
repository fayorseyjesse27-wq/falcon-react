import { motion } from 'framer-motion'
import ScrollExpand from './ScrollExpand.jsx'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

const HERO_IMG = 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=2000&q=80'

export default function Hero() {
  return (
    <header className="relative min-h-[92vh] flex items-end overflow-hidden">
      {/* full-bleed cinematic photo */}
      <ScrollExpand className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Global sourcing and logistics" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-void/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-void/60 via-transparent to-void/40" />
        </div>
      </ScrollExpand>

      {/* faint grain for texture */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E")' }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative w-full px-[6%] pb-20 pt-40"
      >
        <div className="max-w-[1180px] mx-auto">
          <motion.div variants={item} className="font-display italic text-2xl text-accentBright/90 mb-5">
            <ScrollExpand>
              Discover
            </ScrollExpand>
          </motion.div>

          <motion.h1 variants={item} className="font-display font-semibold text-[2.4rem] sm:text-5xl lg:text-[4.4rem] leading-[1.04] text-chrome1 mb-7 max-w-3xl">
            Whatever You Need,<br />
            <em className="italic font-medium text-accentBright">However Fast</em> You Need It.
          </motion.h1>

          <motion.p variants={item} className="text-chrome2/90 text-base lg:text-lg max-w-xl mb-10 font-light leading-relaxed">
            Falcon Corporation locates, negotiates, and delivers the materials, equipment, and finished goods that
            institutions, enterprises, and entrepreneurs depend on — with the speed and accountability that serious
            procurement demands.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-10">
            <motion.a
              href="#request"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="font-mono text-[0.72rem] font-bold uppercase tracking-wider px-8 py-4 rounded-sm text-[#231A0A] bg-gradient-to-b from-accentBright to-accent shadow-[0_10px_26px_rgba(201,169,104,0.25)]"
            >
              Submit a Material Request
            </motion.a>
            <motion.a
              href="#why"
              whileHover={{ x: 4 }}
              className="font-body text-sm text-chrome1 border-b border-accent/60 pb-1 tracking-wide"
            >
              See how we work →
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </header>
  )
}

