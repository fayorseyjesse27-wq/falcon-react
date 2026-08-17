const stats = [
  ['Response Time', 'Less Than 3 Hours'],
  ['Sourcing Network', 'Global'],
  ['Served', 'Private, Public & Institutional'],
  ['Status', 'Accepting New Requests'],
]

export default function StatStrip() {
  return (
    <section className="border-b border-white/[0.09] px-[6%] py-8 bg-panel">
      <div className="max-w-[1180px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-6">
        {stats.map(([label, value], i) => (
          <div key={label} className={`px-4 ${i !== 0 ? 'md:border-l md:border-white/[0.09]' : ''}`}>
            <div className="font-mono text-[0.64rem] uppercase tracking-wider text-textdim mb-1.5">{label}</div>
            <div className={`font-display text-lg ${label === 'Status' ? 'text-accentBright' : 'text-chrome1'}`}>{value}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
