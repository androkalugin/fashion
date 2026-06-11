import PlaceholderImage from '../components/PlaceholderImage'
import { Link } from 'react-router-dom'

const items = [
  { label: 'Платье миди — WB', ratio: 'aspect-[3/4]', tag: 'Маркетплейс' },
  { label: 'Пальто — editorial', ratio: 'aspect-[2/3]', tag: 'Лукбук' },
  { label: 'Джинсы — Reels', ratio: 'aspect-[9/16]', tag: 'Видео' },
  { label: 'Блузка — каталог', ratio: 'aspect-square', tag: 'Маркетплейс' },
  { label: 'Костюм — Ozon', ratio: 'aspect-[3/4]', tag: 'Маркетплейс' },
  { label: 'Пиджак — editorial', ratio: 'aspect-[2/3]', tag: 'Лукбук' },
  { label: 'Платье вечернее', ratio: 'aspect-[3/4]', tag: 'Лукбук' },
  { label: 'Топ — белый фон', ratio: 'aspect-square', tag: 'Предметка' },
  { label: 'Шорты — улица', ratio: 'aspect-[3/4]', tag: 'Лайфстайл' },
  { label: 'Пальто-кокон', ratio: 'aspect-[2/3]', tag: 'Лукбук' },
  { label: 'Юбка — Lamoda', ratio: 'aspect-[3/4]', tag: 'Маркетплейс' },
  { label: 'Рубашка — Stories', ratio: 'aspect-[9/16]', tag: 'Видео' },
]

const tags = ['Все', 'Маркетплейс', 'Лукбук', 'Предметка', 'Лайфстайл', 'Видео']

import { useState } from 'react'

export default function Portfolio() {
  const [activeTag, setActiveTag] = useState('Все')

  const filtered = activeTag === 'Все' ? items : items.filter(i => i.tag === activeTag)

  return (
    <>
      <section className="section-pad">
        <div className="max-w-screen-xl mx-auto">
          <p className="label-caps mb-4 text-stone-400">Портфолио</p>
          <h1 className="font-serif text-4xl md:text-6xl font-light text-graphite mb-16 leading-[1.05]">
            Работы
          </h1>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-px mb-12 bg-stone-200 w-fit">
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`text-[10px] tracking-widest uppercase px-5 py-2.5 transition-colors duration-150 ${
                  activeTag === tag
                    ? 'bg-graphite text-cream'
                    : 'bg-cream text-stone-400 hover:text-graphite'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-stone-200">
            {filtered.map((item, i) => (
              <div key={i} className="group cursor-pointer overflow-hidden relative">
                <PlaceholderImage
                  label=""
                  aspectRatio={item.ratio}
                  className="w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-graphite/0 group-hover:bg-graphite/20 transition-all duration-300 flex flex-col justify-end p-4">
                  <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-[9px] tracking-widest uppercase text-cream/70 mb-1">{item.tag}</p>
                    <p className="text-xs tracking-wider uppercase text-cream font-light">{item.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="label-caps mb-3 text-stone-400">Хотите так же?</p>
            <h2 className="font-serif text-2xl md:text-4xl font-light text-graphite leading-[1.1]">
              Оставьте заявку<br />и получите пробный кадр
            </h2>
          </div>
          <Link to="/apply" className="btn-primary shrink-0">
            Оставить заявку
          </Link>
        </div>
      </section>
    </>
  )
}
