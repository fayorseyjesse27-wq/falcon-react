import { motion } from 'framer-motion'
import SplitFlapText from './SplitFlapText'

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-[6%] py-5 backdrop-blur-md bg-void/90 border-b border-white/[0.09]">
      <div className="flex items-center gap-3 font-display font-semibold text-4xl">
        <svg viewBox="0 0 32 32" fill="none" className="w-11 h-11">
          <defs>
            <linearGradient id="chromeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F6F7F8" />
              <stop offset="55%" stopColor="#9AA0A8" />
              <stop offset="100%" stopColor="#CBCFD5" />
            </linearGradient>
          </defs>
          <path d="M16 3 L27 16 L16 29 L5 16 Z" stroke="url(#chromeGrad)" strokeWidth="1.4" fill="none" />
          <path d="M16 9 L21.5 16 L16 23 L10.5 16 Z" fill="url(#chromeGrad)" opacity="0.9" />
        </svg>
        <SplitFlapText text="Falcon " className="text-chrome1" />
        <SplitFlapText text="Corporation" className="text-chrome3 font-medium" />
      </div>

      <div className="hidden md:flex gap-8 font-mono text-xs uppercase tracking-wider">
        {[
          ['Request Console', '#request'],
          ['Why Falcon', '#why'],
          ['Who We Serve', '#sectors'],
          ['What We Source', '#categories'],
          ['Contact', '#contact'],
        ].map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="text-textdim hover:text-chrome1 border-b border-transparent hover:border-accent pb-1 transition-colors"
          >
            {label}
          </a>
        ))}
      </div>

      <motion.a
        href="#request"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm text-void bg-gradient-to-b from-chrome1 to-chrome2 shadow-[0_1px_0_rgba(255,255,255,0.5)_inset,0_8px_20px_rgba(0,0,0,0.35)]"
      >
        Get a Quote
      </motion.a>
    </nav>
  )
}
