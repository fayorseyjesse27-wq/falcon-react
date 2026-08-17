import Reveal from './Reveal.jsx'

const reviews = [
  {
    name: 'Procurement Lead',
    org: 'Manufacturing Firm',
    stars: 5,
    text: 'Falcon located a component our usual suppliers had backordered for months. Quote came back the next day and delivery followed exactly as promised.',
  },
  {
    name: 'Facilities Manager',
    org: 'Educational Institution',
    stars: 4,
    text: 'Straightforward process from request to delivery. Communication was clear throughout and pricing was fair for the volume we needed.',
  },
]

export default function Testimonials() {
  return (
    <section className="px-[6%] py-8">
      <div className="max-w-[1180px] mx-auto mb-14">
        <Reveal>
          <div className="font-display italic text-xl text-accentBright/90 mb-3">Learn more about</div>
          <h2 className="font-display font-semibold text-3xl lg:text-[2.6rem] text-chrome1">What Clients Say</h2>
        </Reveal>
      </div>

      <div className="max-w-[1180px] mx-auto grid md:grid-cols-2 gap-8">
        {reviews.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.1}>
            <div className="border-t border-white/[0.12] pt-6">
              <div className="text-accent mb-3 text-sm tracking-widest">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
              <p className="text-chrome2/85 font-light leading-relaxed mb-5">&ldquo;{r.text}&rdquo;</p>
              <div className="font-display text-chrome1">{r.name}</div>
              <div className="font-mono text-[0.68rem] uppercase tracking-wider text-textdim mt-1">{r.org}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
