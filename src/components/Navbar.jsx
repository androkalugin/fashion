import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinkClass = ({ isActive }) =>
    `label-caps transition-colors duration-150 ${
      isActive ? 'text-graphite' : 'text-stone-400 hover:text-graphite'
    }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/95 backdrop-blur-sm border-b border-stone-200' : 'bg-cream border-b border-stone-200'
      }`}
    >
      <nav className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20 h-14 flex items-center justify-between">
        <Link to="/" className="font-serif text-base font-light tracking-widest text-graphite uppercase select-none">
          AISHOT
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          <NavLink to="/portfolio" className={navLinkClass}>Работы</NavLink>
          <NavLink to="/how-it-works" className={navLinkClass}>Как это работает</NavLink>
          <Link to="/apply" className="btn-accent text-[10px] py-2 px-5">
            Оставить заявку
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Меню"
        >
          <span className={`block h-px w-6 bg-graphite transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-px w-6 bg-graphite transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-graphite transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-stone-200 px-6 py-8 flex flex-col gap-6">
          <NavLink to="/portfolio" className={navLinkClass}>Работы</NavLink>
          <NavLink to="/how-it-works" className={navLinkClass}>Как это работает</NavLink>
          <Link to="/apply" className="btn-primary inline-block text-center mt-2">
            Оставить заявку
          </Link>
        </div>
      )}
    </header>
  )
}
