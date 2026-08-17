export default function Footer() {
  return (
    <footer className="border-t border-white/[0.09] px-[6%] py-9 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-wide text-textdim">
      <div>© 2026 Falcon Corporation — Kumasi, Ghana</div>
      <div className="flex gap-6 flex-wrap">
        <a href="mailto:rigwelladdison6@gmail.com" className="hover:text-accent transition-colors">Email</a>
        <a href="https://wa.me/233249615833" target="_blank" rel="noopener" className="hover:text-accent transition-colors">WhatsApp</a>
        <a href="tel:+233249615833" className="hover:text-accent transition-colors">Call</a>
      </div>
    </footer>
  )
}
