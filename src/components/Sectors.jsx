const sectors = [
  'Private Enterprise',
  'Public Sector',
  'Educational Institutions',
  'Government Bodies',
  'Independent Entrepreneurs',
]

export default function Sectors() {
  const loop = [...sectors, ...sectors]
  return (
    <section id="sectors" className="bg-panel border-b border-white/[0.09] py-5 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {loop.map((s, i) => (
          <span key={i} className="flex items-center font-mono text-xs uppercase tracking-wider text-textdim mx-4">
            {s}
            <span className="text-accent/60 ml-8">·</span>
          </span>
        ))}
      </div>
    </section>
  )
}
