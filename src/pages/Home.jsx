import { Link } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'

const services = [
  {
    title: 'Фото на модели',
    desc: 'Ваши вещи — на AI-модели в студии или лайфстайл-локации. Подходит для карточек товаров и каталогов.',
  },
  {
    title: 'Лукбук',
    desc: 'Серия editorial-кадров для сезонной коллекции. Единый стиль, атмосфера, история бренда.',
  },
  {
    title: 'Предметная съёмка',
    desc: 'Чистый белый фон, правильный свет. Требования WB, Ozon, Lamoda — выполнены.',
  },
  {
    title: 'Видео для Reels',
    desc: 'Короткие вертикальные ролики с AI-моделью. Скоро в открытом доступе.',
    soon: true,
  },
]

const galleryItems = [
  { label: 'Платье — карточка WB', ratio: 'aspect-[3/4]' },
  { label: 'Пальто — editorial', ratio: 'aspect-[2/3]' },
  { label: 'Костюм — каталог', ratio: 'aspect-square' },
  { label: 'Джинсы — Reels', ratio: 'aspect-[9/16]' },
  { label: 'Блузка — лукбук', ratio: 'aspect-[3/4]' },
  { label: 'Платье — Ozon', ratio: 'aspect-square' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[calc(100vh-56px)] flex flex-col lg:flex-row">
        <div className="flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 lg:py-0 order-2 lg:order-1">
          <p className="label-caps mb-6 text-stone-400">AI-фотосъёмка одежды</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-graphite leading-[1.05] mb-8 max-w-xl">
            Ваша одежда<br />
            на модели —<br />
            без фотосессии
          </h1>
          <p className="text-sm text-stone-500 leading-relaxed mb-10 max-w-sm font-light">
            Превращаем флэтлеи, вешалку или предметку в готовые
            изображения на модели, лукбуки и карточки для маркетплейсов.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/apply" className="btn-primary inline-block text-center">
              Оставить заявку
            </Link>
            <Link to="/how-it-works" className="btn-outline inline-block text-center">
              Как это работает
            </Link>
          </div>
        </div>
        <div className="flex-1 order-1 lg:order-2 min-h-64 lg:min-h-0">
          <PlaceholderImage
            label="Фото на модели — пример результата"
            aspectRatio="h-full min-h-64 lg:min-h-screen"
            className="w-full"
          />
        </div>
      </section>

      {/* Services */}
      <section className="section-pad border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto">
          <p className="label-caps mb-12">Что мы делаем</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200">
            {services.map((s) => (
              <div key={s.title} className="bg-cream p-8 flex flex-col gap-4">
                <div className="mb-2">
                  <PlaceholderImage label="" aspectRatio="aspect-square" className="w-16 h-16" />
                </div>
                <div className="flex items-start gap-2">
                  <h3 className="text-sm font-medium tracking-editorial uppercase text-graphite leading-snug">
                    {s.title}
                  </h3>
                  {s.soon && (
                    <span className="text-[9px] tracking-widest uppercase text-accent border border-accent px-1.5 py-0.5 mt-0.5 shrink-0">
                      Скоро
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-500 leading-relaxed font-light">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="section-pad border-t border-stone-200 bg-stone-100">
        <div className="max-w-screen-xl mx-auto">
          <p className="label-caps mb-12">До и после</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            <div>
              <PlaceholderImage label="Исходный флэтлей" aspectRatio="aspect-[4/5]" />
              <p className="label-caps mt-3 text-stone-400">Исходник — флэтлей</p>
            </div>
            <div>
              <PlaceholderImage label="Результат — модель, studio" aspectRatio="aspect-[4/5]" className="bg-stone-200" />
              <p className="label-caps mt-3 text-graphite">Результат — на модели</p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-stone-200 max-w-xs" />
            <span className="label-caps text-stone-400">флэтлей → готовый кадр</span>
            <div className="h-px flex-1 bg-stone-200 max-w-xs" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-pad border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <p className="label-caps">Примеры работ</p>
            <Link to="/portfolio" className="text-[10px] tracking-widest uppercase text-stone-400 hover:text-graphite transition-colors border-b border-stone-300 pb-0.5">
              Все работы
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-stone-200">
            {galleryItems.map((item) => (
              <PlaceholderImage
                key={item.label}
                label={item.label}
                aspectRatio={item.ratio}
                className="w-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad border-t border-stone-200 bg-graphite">
        <div className="max-w-screen-xl mx-auto text-center">
          <p className="label-caps text-stone-400 mb-6">Начните прямо сейчас</p>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-cream leading-[1.1] mb-8 max-w-2xl mx-auto">
            Готовые кадры<br />за 24–48 часов
          </h2>
          <p className="text-sm text-stone-400 mb-12 max-w-sm mx-auto leading-relaxed font-light">
            Отправьте фото вещей и получите профессиональные изображения
            на модели без найма студии и фотографа.
          </p>
          <Link to="/apply" className="inline-block bg-cream text-graphite text-xs font-medium tracking-widest uppercase px-10 py-4 border border-cream hover:bg-transparent hover:text-cream transition-all duration-200">
            Оставить заявку
          </Link>
        </div>
      </section>
    </>
  )
}
