export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60">
      <div className="max-w-7xl mx-auto px-6 py-10 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© 2025 Porsche Concept Experience. Unofficial fan-made concept.</p>
        <div className="flex items-center gap-6">
          <a href="#top" className="hover:text-white">Back to top</a>
          <a href="#build" className="hover:text-white">Build</a>
        </div>
      </div>
    </footer>
  )
}
