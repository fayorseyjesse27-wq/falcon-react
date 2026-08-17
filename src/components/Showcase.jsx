import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import ScrollExpand from './ScrollExpand.jsx'

const panels = [
  {
    tag: 'Category 01',
    title: 'Raw Materials',
    text: 'The base materials your project or product line runs on — sourced from vetted manufacturers, at volume, and matched precisely to your specification.',
    img: 'https://images.unsplash.com/photo-1763771420303-0f11ccf613d1?auto=format&fit=crop&w=1400&q=80',
  },
  {
    tag: 'Category 02',
    title: 'Components & Equipment',
    text: 'Parts, machinery, laboratory and office equipment — ready to slot into your operation, quality-checked before they ever ship.',
    img: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=80',
  },
  {
    tag: 'Category 03',
    title: 'Hard-to-Find & Custom Requests',
    text: "Can't find it anywhere else? That is exactly the kind of request Falcon exists for. Bring it to us and we'll hunt it down.",
    img: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=80',
  },
]

export default function Showcase() {
  return (
    <section id="categories" className="px-[6%] py-8">
      <div className="max-w-[1180px] mx-auto mb-16">
        <Reveal>
          <div className="font-display italic text-xl text-accentBright/90 mb-3">
            <ScrollExpand>
              Discover
            </ScrollExpand>
          </div>
          <h2 className="font-display font-semibold text-3xl lg:text-[2.6rem] text-chrome1">What We Source</h2>
        </Reveal>
      </div>

      <div className="max-w-[1180px] mx-auto space-y-24">
        {panels.map((p, i) => (
          <Reveal key={p.title} delay={0.05}>
            <div className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <motion.div
                className="relative rounded-md overflow-hidden aspect-[4/3]"
                initial={{ opacity: 0, scale: 1.04 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-md" />
              </motion.div>

              <div>
                <span className="block font-mono text-[0.66rem] uppercase tracking-[0.14em] text-accent mb-4">{p.tag}</span>
                <h3 className="font-display font-semibold text-2xl lg:text-3xl text-chrome1 mb-4">{p.title}</h3>
                <p className="text-chrome2/80 font-light leading-relaxed mb-7 max-w-md">{p.text}</p>
                <motion.a
                  href="#request"
                  whileHover={{ x: 4 }}
                  className="inline-flex items-center gap-2 font-body text-sm text-chrome1 border-b border-accent/60 pb-1 tracking-wide"
                >
                  Request this category →
                </motion.a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
