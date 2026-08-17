import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './Reveal.jsx'

const categories = ['Raw Materials', 'Components & Finished Goods', 'Equipment & Machinery', 'Hard-to-Find / Custom']
const deliveryOptions = [
  { value: 'Home Delivery', title: 'Home Delivery', desc: 'Delivered to a residential address you specify.' },
  { value: 'Workplace / Site Delivery', title: 'Workplace / Site', desc: 'Delivered directly to the site or workplace where it’s needed.' },
]

function genRef() {
  return 'REF — FLC-' + Math.floor(100000 + Math.random() * 900000)
}

export default function RequestConsole() {
  const [category, setCategory] = useState('')
  const [delivery, setDelivery] = useState('')
  const [sent, setSent] = useState(false)
  const refCode = useRef(genRef())

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const material = form.material.value.trim()
    const details = form.details.value.trim()
    const name = form.name.value.trim()
    const phone = form.phone.value.trim()
    const email = form.email.value.trim()
    const address = form.address.value.trim()

    if (!material || !details || !name || !phone || !category || !delivery) {
      alert('Please fill in the material, category, details, delivery method, name, and phone — these are needed to quote your request.')
      return
    }

    const subject = `Material Request — ${material} [${refCode.current}]`
    const body = `New request from the Falcon Corporation website.

Reference: ${refCode.current}
Material / Product: ${material}
Category: ${category}

Specifications & details:
${details}

Delivery method: ${delivery}
Delivery address: ${address || 'Not provided'}

Contact name / organization: ${name}
Phone: ${phone}
Email: ${email || 'Not provided'}`

    window.location.href = `mailto:rigwelladdison6@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="px-[6%] pb-28" id="request">
      <div className="max-w-[1120px] mx-auto pb-12">
        <Reveal className="text-center max-w-xl mx-auto mb-14">
          <div className="font-display italic text-xl text-accentBright/90 mb-3">Bring us your list</div>
          <h2 className="font-display font-semibold text-3xl lg:text-4xl text-chrome1">The Request Console</h2>
          <p className="text-chrome2/70 font-light mt-4">Tell us exactly what you need. The more detail you give us, the faster and more precisely we can quote it.</p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <form
          onSubmit={handleSubmit}
          className="max-w-[1080px] mx-auto rounded-md border border-white/[0.18] bg-gradient-to-b from-panel2 to-panel shadow-[0_30px_80px_rgba(0,0,0,0.5),0_1px_0_rgba(255,255,255,0.04)_inset]"
        >
          <div className="flex items-center justify-between px-9 py-6 border-b border-white/[0.09]">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-chrome2">
              <span className="relative flex h-[7px] w-[7px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60"></span>
                <span className="relative inline-flex rounded-full h-[7px] w-[7px] bg-accent"></span>
              </span>
              New Material Requisition
            </div>
            <div className="font-mono text-xs text-textdim">{refCode.current}</div>
          </div>

          <div className="px-9 py-11 space-y-8">
            <Field label="Material or product needed" required>
              <input name="material" type="text" placeholder="e.g. Laboratory equipment, structural steel, office furniture, IT hardware..." required
                className="input" />
            </Field>

            <div>
              <FieldLabel required>Category</FieldLabel>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {categories.map((c) => (
                  <motion.div
                    key={c}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setCategory(c)}
                    className={`cursor-pointer text-center rounded-sm border px-3 py-3.5 font-mono text-[0.7rem] uppercase tracking-wide transition-colors ${
                      category === c
                        ? 'border-accent bg-accent/[0.14] text-accentBright shadow-[0_0_0_1px_#C9A968_inset]'
                        : 'border-white/[0.18] bg-white/[0.02] text-textdim hover:border-chrome3 hover:text-chrome1'
                    }`}
                  >
                    {c}
                  </motion.div>
                ))}
              </div>
            </div>

            <Field label="Specifications & details" required>
              <textarea name="details" placeholder="Quantity, grade/spec, dimensions, brand preference, budget range, deadline — anything that helps us quote accurately." required
                className="input min-h-[110px] resize-y" />
              <p className="text-textdim text-sm mt-2">The more precise this is, the tighter your quote will be.</p>
            </Field>

            <div>
              <FieldLabel required>Delivery method</FieldLabel>
              <div className="grid sm:grid-cols-2 gap-4">
                {deliveryOptions.map((opt) => (
                  <motion.div
                    key={opt.value}
                    whileHover={{ y: -2 }}
                    onClick={() => setDelivery(opt.value)}
                    className={`cursor-pointer rounded-sm border px-5 py-5 transition-colors ${
                      delivery === opt.value ? 'border-accent bg-accent/[0.14]' : 'border-white/[0.18] bg-white/[0.02] hover:border-chrome3'
                    }`}
                  >
                    <h4 className="font-display font-semibold text-chrome1 flex items-center justify-between mb-1.5">
                      {opt.title}
                      <span className={`w-4 h-4 rounded-full border relative flex-shrink-0 ${delivery === opt.value ? 'border-accent' : 'border-white/[0.18]'}`}>
                        {delivery === opt.value && <span className="absolute inset-[3px] rounded-full bg-accent" />}
                      </span>
                    </h4>
                    <p className="text-textdim text-sm">{opt.desc}</p>
                  </motion.div>
                ))}
              </div>

              <AnimatePresence>
                {delivery && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: 18 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <FieldLabel>Delivery address</FieldLabel>
                    <input name="address" type="text" placeholder="Street, area, city" className="input" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Your name / organization" required>
                <input name="name" type="text" placeholder="Full name or institution name" required className="input" />
              </Field>
              <Field label="Phone number" required>
                <input name="phone" type="tel" placeholder="e.g. 024 961 5833" required className="input" />
              </Field>
            </div>

            <Field label="Email address">
              <input name="email" type="email" placeholder="you@organization.com" className="input" />
            </Field>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-9 py-7 border-t border-white/[0.09]">
            <p className="text-textdim text-sm max-w-sm">
              <strong className="text-chrome2">Where this goes:</strong> submitting opens a pre-filled email to our sourcing desk. You can also send it straight to WhatsApp below.
            </p>
            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="font-mono text-[0.78rem] font-bold uppercase tracking-wider px-7 py-4 rounded-sm text-[#231A0A] bg-gradient-to-b from-accentBright to-accent shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_10px_26px_rgba(201,169,104,0.25)]"
            >
              Send Request →
            </motion.button>
          </div>
        </form>
      </Reveal>

      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center text-accentBright font-mono text-xs uppercase tracking-wider mt-6"
          >
            Email draft opened — check your mail app to send it.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap justify-center gap-3.5 mt-8">
        <QuickContact
          href="https://wa.me/233249615833"
          label="WhatsApp — 024 961 5833"
          icon={
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.51 2 12.04 2Zm0 18.06h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.34c0-4.55 3.7-8.25 8.26-8.25 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.42 5.83c0 4.55-3.71 8.26-8.25 8.26Zm4.52-6.19c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.83-.2-.48-.4-.42-.56-.42-.14-.01-.31-.01-.47-.01-.16 0-.43.06-.65.31-.23.24-.85.83-.85 2.03s.87 2.36.99 2.52c.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
          }
          fill
        />
        <QuickContact
          href="mailto:rigwelladdison6@gmail.com"
          label="rigwelladdison6@gmail.com"
          icon={
            <>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </>
          }
        />
        <QuickContact
          href="tel:+233249615833"
          label="Call 024 961 5833"
          icon={<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />}
        />
      </div>
    </section>
  )
}

function FieldLabel({ children, required }) {
  return (
    <label className="block font-mono text-[0.68rem] uppercase tracking-wider text-chrome2 mb-3">
      {children} {required && <span className="text-accentBright ml-1">*</span>}
    </label>
  )
}

function Field({ label, required, children }) {
  return (
    <div>
      <FieldLabel required={required}>{label}</FieldLabel>
      {children}
    </div>
  )
}

function QuickContact({ href, label, icon, fill }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener"
      whileHover={{ y: -2, borderColor: '#C9A968', backgroundColor: 'rgba(201,169,104,0.14)' }}
      className="flex items-center gap-2.5 rounded-sm border border-white/[0.18] bg-white/[0.02] px-4.5 py-3 font-mono text-xs uppercase tracking-wide text-chrome1"
    >
      <svg viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.6" className="w-4 h-4 flex-shrink-0">
        {icon}
      </svg>
      {label}
    </motion.a>
  )
}
