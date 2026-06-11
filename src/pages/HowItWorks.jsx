import { Link } from 'react-router-dom'
import PlaceholderImage from '../components/PlaceholderImage'

const steps = [
  {
    num: '01',
    title: 'Оставляете заявку',
    desc: 'Заполняете форму: загружаете фото вещей (флэтлеи, вешалку, манекен), указываете количество позиций и желаемый результат. Это занимает 5–10 минут.',
    label: 'Форма заявки',
  },
  {
    num: '02',
    title: 'Выбираем модель и стиль',
    desc: 'Мы связываемся с вами в Telegram и вместе подбираем типаж модели, фон, формат кадра. Можем ориентироваться на ваши референсы.',
    label: 'Бриф и стиль',
  },
  {
    num: '03',
    title: 'Генерируем изображения',
    desc: 'AI-система обрабатывает ваши вещи и создаёт финальные кадры. Среднее время — 24–48 часов с момента согласования.',
    label: 'AI-обработка',
  },
  {
    num: '04',
    title: 'Получаете готовые файлы',
    desc: 'Высылаем изображения в нужных форматах и разрешениях — для маркетплейсов, соцсетей или каталога. При необходимости — правки.',
    label: 'Готовый результат',
  },
]

const faq = [
  {
    q: 'Какое качество у итоговых изображений?',
    a: 'Финальные файлы — от 3000px по длинной стороне, JPEG/PNG. Подходят для печати, маркетплейсов и digital.',
  },
  {
    q: 'Сколько стоит?',
    a: 'Цена зависит от объёма, типа съёмки и срочности. Оставьте заявку — рассчитаем индивидуально и быстро.',
  },
  {
    q: 'Я отправляю реальные вещи?',
    a: 'Нет. Вы отправляете только фотографии — флэтлеи, фото на вешалке или на манекене. Физическая доставка не нужна.',
  },
  {
    q: 'Как быстро?',
    a: 'Стандартные сроки — 24–48 часов после финального брифа. Для срочных заказов — обсуждается отдельно.',
  },
]

import { useState } from 'react'

export default function HowItWorks() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <>
      <section className="section-pad">
        <div className="max-w-screen-xl mx-auto">
          <p className="label-caps mb-4 text-stone-400">Процесс</p>
          <h1 className="font-serif text-4xl md:text-6xl font-light text-graphite mb-20 leading-[1.05] max-w-xl">
            Как это<br />работает
          </h1>

          {/* Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-px bg-stone-200">
            {steps.map((step, i) => (
              <div key={step.num} className="bg-cream p-8 lg:p-10 flex flex-col gap-6">
                <div className="flex items-start justify-between">
                  <span className="font-serif text-6xl lg:text-8xl font-light text-stone-200 leading-none select-none">
                    {step.num}
                  </span>
                  <PlaceholderImage label={step.label} aspectRatio="w-16 h-16" className="shrink-0" />
                </div>
                <div>
                  <h3 className="text-sm font-medium tracking-editorial uppercase text-graphite mb-3 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-500 leading-relaxed font-light">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute right-0 top-1/2 w-4 h-px bg-stone-300" />
                )}
              </div>
            ))}
          </div>

          {/* Flow arrow on mobile */}
          <div className="lg:hidden flex items-center justify-center my-4 gap-2">
            <div className="h-8 w-px bg-stone-300" />
          </div>
        </div>
      </section>

      {/* Full-width banner */}
      <section className="border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-20 py-0">
          <PlaceholderImage label="Пример готового лукбука" aspectRatio="aspect-[21/9] md:aspect-[3/1]" />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad border-t border-stone-200">
        <div className="max-w-screen-xl mx-auto">
          <p className="label-caps mb-12">Частые вопросы</p>
          <div className="max-w-2xl divide-y divide-stone-200">
            {faq.map((item, i) => (
              <div key={i}>
                <button
                  className="w-full flex items-start justify-between gap-4 py-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm text-graphite font-light leading-relaxed">{item.q}</span>
                  <span className="text-stone-400 shrink-0 text-lg leading-none mt-0.5">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="pb-5">
                    <p className="text-xs text-stone-500 leading-relaxed font-light">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad border-t border-stone-200 bg-stone-100">
        <div className="max-w-screen-xl mx-auto text-center">
          <p className="label-caps mb-6 text-stone-400">Попробуйте</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-graphite mb-10 leading-[1.1]">
            Готовы начать?
          </h2>
          <Link to="/apply" className="btn-primary inline-block">
            Оставить заявку
          </Link>
        </div>
      </section>
    </>
  )
}
