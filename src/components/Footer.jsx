import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-cream">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <p className="font-serif text-sm font-light tracking-widest uppercase text-graphite mb-4">AISHOT</p>
          <p className="text-xs text-stone-400 leading-relaxed max-w-xs">
            AI-фотосъёмка одежды для брендов,<br />шоурумов и продавцов на маркетплейсах.
          </p>
        </div>

        <div>
          <p className="label-caps mb-4">Навигация</p>
          <nav className="flex flex-col gap-3">
            <Link to="/" className="text-xs text-stone-400 hover:text-graphite transition-colors tracking-wider uppercase">Главная</Link>
            <Link to="/portfolio" className="text-xs text-stone-400 hover:text-graphite transition-colors tracking-wider uppercase">Работы</Link>
            <Link to="/how-it-works" className="text-xs text-stone-400 hover:text-graphite transition-colors tracking-wider uppercase">Как это работает</Link>
            <Link to="/apply" className="text-xs text-stone-400 hover:text-graphite transition-colors tracking-wider uppercase">Оставить заявку</Link>
          </nav>
        </div>

        <div>
          <p className="label-caps mb-4">Контакты</p>
          <div className="flex flex-col gap-3">
            <a href="https://t.me/aishot" className="text-xs text-stone-400 hover:text-graphite transition-colors tracking-wider">
              Telegram: @aishot
            </a>
            <a href="mailto:hello@aishot.ru" className="text-xs text-stone-400 hover:text-graphite transition-colors tracking-wider">
              hello@aishot.ru
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-200 max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
        <p className="text-[10px] text-stone-300 tracking-wider uppercase">
          &copy; {new Date().getFullYear()} AISHOT
        </p>
        <p className="text-[10px] text-stone-300 tracking-wider uppercase">
          AI-фотосъёмка одежды
        </p>
      </div>
    </footer>
  )
}
